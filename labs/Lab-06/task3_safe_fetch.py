"""Task 3: a fault-tolerant JSON fetch with retries and a fallback."""

import time
from typing import Any, Dict

import requests
from requests.exceptions import (
    ConnectionError as RequestConnectionError,
    HTTPError,
    JSONDecodeError,
    Timeout,
)

API_URL = "https://official-joke-api.appspot.com/jokes/random"
MAX_RETRIES = 3
RETRY_DELAY = 1
FALLBACK: Dict[str, Any] = {"status": "fallback", "data": None}


def safe_fetch(url: str, retries: int = MAX_RETRIES) -> Dict[str, Any]:
    """Fetch JSON from a URL and never let the program crash."""
    for attempt in range(1, retries + 1):
        try:
            response = requests.get(url, timeout=3)
            response.raise_for_status()
            return {"status": "ok", "data": response.json()}
        except Timeout:
            print(f"Attempt {attempt}/{retries}: request timed out")
        except RequestConnectionError:
            print(f"Attempt {attempt}/{retries}: connection error")
        except HTTPError as error:
            print(f"Attempt {attempt}/{retries}: HTTP status error -> {error}")
        except JSONDecodeError:
            print(f"Attempt {attempt}/{retries}: response was not valid JSON")
        except Exception as error:  # pylint: disable=broad-exception-caught
            print(f"Attempt {attempt}/{retries}: unexpected error -> {error}")
        if attempt < retries:
            time.sleep(RETRY_DELAY)

    print("All retries failed. Returning the fallback value.")
    return FALLBACK


if __name__ == "__main__":
    print("1) Fetching a random joke from the working API\n")
    print("Result:", safe_fetch(API_URL))

    print("\n\n2) Calling a bad endpoint to show the fallback value\n")
    print("Result:", safe_fetch("https://official-joke-api.appspot.com/jokes/unknown"))
