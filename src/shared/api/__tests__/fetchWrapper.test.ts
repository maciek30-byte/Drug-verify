import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchWrapper, FetchError } from "../fetchWrapper";

describe("fetchWrapper", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("should fetch successfully", async () => {
    const mockData = { id: 1, name: "Test" };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    const promise = fetchWrapper("https://api.example.com/data");
    await vi.runAllTimersAsync();
    const result = await promise;

    expect(result).toEqual(mockData);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("should retry on network error", async () => {
    const mockData = { success: true };
    global.fetch = vi
      .fn()
      .mockRejectedValueOnce(new Error("Network error"))
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValue({
        ok: true,
        json: async () => mockData,
      });

    const promise = fetchWrapper("https://api.example.com/data", {
      retries: 3,
      retryDelay: 100,
    });

    await vi.runAllTimersAsync();
    const result = await promise;

    expect(result).toEqual(mockData);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it("should not retry on 4xx errors", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    const promise = fetchWrapper("https://api.example.com/data");

    // Handle the rejection before running timers to avoid unhandled rejection
    const rejectionPromise = promise.catch(() => {});

    await vi.runAllTimersAsync();

    await expect(promise).rejects.toThrow(FetchError);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("should retry on 5xx errors", async () => {
    const mockData = { success: true };
    global.fetch = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
      })
      .mockResolvedValue({
        ok: true,
        json: async () => mockData,
      });

    const promise = fetchWrapper("https://api.example.com/data", {
      retries: 2,
      retryDelay: 100,
    });

    await vi.runAllTimersAsync();
    const result = await promise;

    expect(result).toEqual(mockData);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("should use custom retry delay", async () => {
    const mockData = { success: true };
    global.fetch = vi
      .fn()
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValue({
        ok: true,
        json: async () => mockData,
      });

    const startTime = Date.now();
    const promise = fetchWrapper("https://api.example.com/data", {
      retries: 1,
      retryDelay: 50,
    });

    await vi.runAllTimersAsync();
    await promise;

    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("should throw after max retries", async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error"));

    const promise = fetchWrapper("https://api.example.com/data", {
      retries: 2,
      retryDelay: 100,
    });

    // Handle the rejection before running timers to avoid unhandled rejection
    const rejectionPromise = promise.catch(() => {});

    await vi.runAllTimersAsync();

    await expect(promise).rejects.toThrow(FetchError);
    expect(fetch).toHaveBeenCalledTimes(3); // initial + 2 retries
  });
});
