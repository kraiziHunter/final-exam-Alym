(function (root) {
  "use strict";

  var MAX_BINARY_INPUT = 1000000000000; // 10^12
  var MAX_PALINDROME_LENGTH = 500;
  var DEFAULT_TRACE_PAGE_SIZE = 50;

  /**
   * Repeats a string `count` times using recursion (no loops).
   */
  function repeatStr(str, count) {
    if (count <= 0) return "";
    return str + repeatStr(str, count - 1);
  }

  /**
   * Validates and parses input for binary conversion.
   */
  function validateBinaryInput(rawInput) {
    var trimmed = String(rawInput == null ? "" : rawInput).trim();
    if (trimmed === "") {
      return { ok: false, error: "Please enter a non-negative integer (e.g., 42)." };
    }
    if (!/^-?\d+$/.test(trimmed)) {
      return { ok: false, error: "Binary form requires a whole integer (digits 0-9 only)." };
    }
    var num = Number(trimmed);
    if (!Number.isSafeInteger(num)) {
      return { ok: false, error: "Number is too big! Please enter an integer up to 1,000,000,000,000." };
    }
    if (num < 0) {
      return { ok: false, error: "Please enter a non-negative integer (0 or greater)." };
    }
    if (num > MAX_BINARY_INPUT) {
      return { ok: false, error: "Input is too big! Please enter an integer up to 1,000,000,000,000." };
    }
    return { ok: true, value: num };
  }

  /**
   * Validates input for palindrome check.
   */
  function validatePalindromeInput(rawInput) {
    var text = String(rawInput == null ? "" : rawInput).trim();
    if (text === "") {
      return { ok: false, error: "Please enter a word, phrase, or number (e.g., racecar)." };
    }
    if (text.length > MAX_PALINDROME_LENGTH) {
      return {
        ok: false,
        error: "Input is too big! Please enter at most " + MAX_PALINDROME_LENGTH + " characters."
      };
    }
    // Normalize: lowercase and keep only Unicode letters and digits (supports EN, RU, KY, etc.)
    var normalized = text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    if (normalized.length === 0) {
      return { ok: false, error: "Please include at least one letter or digit." };
    }
    return { ok: true, value: normalized, original: text };
  }

  /**
   * Plain recursive binary conversion (no loops).
   * Returns { result, calls, trace }.
   */
  function runPlainBinary(n) {
    var calls = 0;
    var trace = [];

    function convert(val, depth) {
      calls += 1;
      var indent = repeatStr("  ", depth);
      trace.push(indent + "call #" + calls + ": toBinary(" + val + ")");

      if (val === 0) {
        trace.push(indent + "return toBinary(0) -> \"0\"");
        return "0";
      }
      if (val === 1) {
        trace.push(indent + "return toBinary(1) -> \"1\"");
        return "1";
      }

      var prefix = convert(Math.floor(val / 2), depth + 1);
      var out = prefix + String(val % 2);
      trace.push(indent + "return toBinary(" + val + ") -> \"" + out + "\"");
      return out;
    }

    var result = convert(n, 0);
    return { result: result, calls: calls, trace: trace };
  }

  /**
   * Creates a memoized binary converter with a closure cache (no loops).
   */
  function createMemoizedBinary() {
    var cache = Object.create(null);

    return function run(n) {
      var calls = 0;
      var trace = [];
      var cacheHits = 0;

      function convert(val, depth) {
        calls += 1;
        var indent = repeatStr("  ", depth);

        if (Object.prototype.hasOwnProperty.call(cache, val)) {
          cacheHits += 1;
          trace.push(indent + "call #" + calls + ": toBinary(" + val + ") [CACHE HIT -> \"" + cache[val] + "\"]");
          return cache[val];
        }

        trace.push(indent + "call #" + calls + ": toBinary(" + val + ")");

        if (val === 0) {
          cache[0] = "0";
          trace.push(indent + "return toBinary(0) -> \"0\"");
          return "0";
        }
        if (val === 1) {
          cache[1] = "1";
          trace.push(indent + "return toBinary(1) -> \"1\"");
          return "1";
        }

        var prefix = convert(Math.floor(val / 2), depth + 1);
        var out = prefix + String(val % 2);
        cache[val] = out;
        trace.push(indent + "return toBinary(" + val + ") -> \"" + out + "\"");
        return out;
      }

      var result = convert(n, 0);
      return { result: result, calls: calls, trace: trace, cacheHits: cacheHits };
    };
  }

  /**
   * Plain recursive palindrome check (no loops).
   * Returns { result, calls, trace }.
   */
  function runPlainPalindrome(str) {
    var calls = 0;
    var trace = [];

    function check(left, right, depth) {
      calls += 1;
      var indent = repeatStr("  ", depth);
      var sub = str.slice(left, right + 1);
      trace.push(indent + "call #" + calls + ": isPalindrome(\"" + sub + "\")");

      if (left >= right) {
        trace.push(indent + "return true (base case)");
        return true;
      }
      if (str[left] !== str[right]) {
        trace.push(indent + "return false ('" + str[left] + "' != '" + str[right] + "')");
        return false;
      }

      var inner = check(left + 1, right - 1, depth + 1);
      trace.push(indent + "return " + inner + " for \"" + sub + "\"");
      return inner;
    }

    var result = check(0, str.length - 1, 0);
    return { result: result, calls: calls, trace: trace };
  }

  /**
   * Creates a memoized palindrome checker with a closure cache (no loops).
   */
  function createMemoizedPalindrome() {
    var cache = Object.create(null);

    return function run(str) {
      var calls = 0;
      var trace = [];
      var cacheHits = 0;

      function check(left, right, depth) {
        calls += 1;
        var indent = repeatStr("  ", depth);
        var sub = str.slice(left, right + 1);

        if (Object.prototype.hasOwnProperty.call(cache, sub)) {
          cacheHits += 1;
          trace.push(indent + "call #" + calls + ": isPalindrome(\"" + sub + "\") [CACHE HIT -> " + cache[sub] + "]");
          return cache[sub];
        }

        trace.push(indent + "call #" + calls + ": isPalindrome(\"" + sub + "\")");

        if (left >= right) {
          cache[sub] = true;
          trace.push(indent + "return true (base case)");
          return true;
        }
        if (str[left] !== str[right]) {
          cache[sub] = false;
          trace.push(indent + "return false ('" + str[left] + "' != '" + str[right] + "')");
          return false;
        }

        var inner = check(left + 1, right - 1, depth + 1);
        cache[sub] = inner;
        trace.push(indent + "return " + inner + " for \"" + sub + "\"");
        return inner;
      }

      var result = check(0, str.length - 1, 0);
      return { result: result, calls: calls, trace: trace, cacheHits: cacheHits };
    };
  }

  /**
   * Slices trace lines according to special rule #3:
   * Trace shows 50 lines + More button.
   */
  function sliceTrace(traceLines, visibleCount) {
    var lines = Array.isArray(traceLines) ? traceLines : [];
    var limit = typeof visibleCount === "number" && visibleCount > 0 ? visibleCount : DEFAULT_TRACE_PAGE_SIZE;
    var visible = lines.slice(0, limit);
    var remaining = Math.max(0, lines.length - visible.length);
    return {
      visible: visible,
      total: lines.length,
      remaining: remaining,
      hasMore: remaining > 0
    };
  }

  /**
   * Measures execution time of a callback using high-resolution timer if available.
   */
  function measureRun(fn) {
    var now = typeof performance !== "undefined" && typeof performance.now === "function"
      ? function () { return performance.now(); }
      : function () { return Date.now(); };

    var start = now();
    var output = fn();
    var end = now();
    var elapsedMs = Number((end - start).toFixed(4));
    return {
      result: output.result,
      calls: output.calls,
      trace: output.trace,
      cacheHits: output.cacheHits || 0,
      timeMs: elapsedMs
    };
  }

  /**
   * High-level runner comparing plain vs memoized recursion.
   */
  function createLabEngine() {
    var memoBinary = createMemoizedBinary();
    var memoPalindrome = createMemoizedPalindrome();

    return {
      execute: function (fnName, rawInput) {
        if (fnName === "binary") {
          var vBin = validateBinaryInput(rawInput);
          if (!vBin.ok) return vBin;

          var plainBin = measureRun(function () { return runPlainBinary(vBin.value); });
          var memoBin = measureRun(function () { return memoBinary(vBin.value); });

          return {
            ok: true,
            fnName: "binary",
            inputDisplay: String(vBin.value),
            resultDisplay: plainBin.result,
            plain: plainBin,
            memoized: memoBin
          };
        }

        if (fnName === "palindrome") {
          var vPal = validatePalindromeInput(rawInput);
          if (!vPal.ok) return vPal;

          var plainPal = measureRun(function () { return runPlainPalindrome(vPal.value); });
          var memoPal = measureRun(function () { return memoPalindrome(vPal.value); });

          return {
            ok: true,
            fnName: "palindrome",
            inputDisplay: vPal.original,
            resultDisplay: plainPal.result ? "Palindrome (true)" : "Not a palindrome (false)",
            plain: plainPal,
            memoized: memoPal
          };
        }

        return { ok: false, error: "Unknown function selected." };
      },
      resetCache: function () {
        memoBinary = createMemoizedBinary();
        memoPalindrome = createMemoizedPalindrome();
      }
    };
  }

  var api = {
    MAX_BINARY_INPUT: MAX_BINARY_INPUT,
    MAX_PALINDROME_LENGTH: MAX_PALINDROME_LENGTH,
    DEFAULT_TRACE_PAGE_SIZE: DEFAULT_TRACE_PAGE_SIZE,
    validateBinaryInput: validateBinaryInput,
    validatePalindromeInput: validatePalindromeInput,
    runPlainBinary: runPlainBinary,
    createMemoizedBinary: createMemoizedBinary,
    runPlainPalindrome: runPlainPalindrome,
    createMemoizedPalindrome: createMemoizedPalindrome,
    sliceTrace: sliceTrace,
    createLabEngine: createLabEngine
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.RecursionLab = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
