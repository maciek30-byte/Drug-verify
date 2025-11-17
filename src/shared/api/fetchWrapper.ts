/**
 * Simple Fetch Wrapper to handle retry strategies and error handling
 */

interface FetchWrapperOptions extends RequestInit {
  retries?: number;
  retryDelay?: number;
  timeout?: number;
}

class FetchError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly response?: Response,
  ) {
    super(message);
    this.name = "FetchError";
  }
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchWrapper<T = unknown>(
  url: string,
  options: FetchWrapperOptions = {},
): Promise<T> {
  const {
    retries = 3,
    retryDelay = 1000,
    timeout = 10000,
    ...fetchOptions
  } = options;

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new FetchError(
          `HTTP error! status: ${response.status}`,
          response.status,
          response,
        );
      }

      const data = await response.json();
      return data as T;
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof Error && error.name === "AbortError") {
        lastError = new FetchError("Request timeout");
      } else if (error instanceof FetchError) {
        lastError = error;
      } else if (error instanceof Error) {
        lastError = new FetchError(error.message);
      } else {
        lastError = new FetchError("Unknown error");
      }

      // Retry not available (4xx)
      if (
        lastError instanceof FetchError &&
        lastError.status &&
        lastError.status >= 400 &&
        lastError.status < 500
      ) {
        throw lastError;
      }

      if (attempt < retries) {
        await delay(retryDelay * (attempt + 1)); // exponential backoff
      }
    }
  }

  throw lastError || new FetchError("Request failed after retries");
}

export { FetchError };
