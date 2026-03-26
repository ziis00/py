import time
import random
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException, NoSuchElementException, WebDriverException

# ──────────────────────────────────────────
# 설정값 (여기만 수정)
# ──────────────────────────────────────────
XPATH = "&&&&"              # ← 실제 XPath로 교체
DEBUG_PORT = 9222
WAIT_AFTER_ENTER = 0.5      # Enter 후 대기 (초)
WAIT_AFTER_REFRESH = 0.5    # 새로고침 후 대기 (초)
PAGE_LOAD_TIMEOUT = 10      # 페이지 로딩 타임아웃 (초)
MAX_RETRY = 3               # 요소 못 찾을 때 최대 재시도 횟수
# ──────────────────────────────────────────


def connect_to_chrome():
    options = Options()
    options.add_experimental_option("debuggerAddress", f"127.0.0.1:{DEBUG_PORT}")
    driver = webdriver.Chrome(options=options)
    driver.set_page_load_timeout(PAGE_LOAD_TIMEOUT)
    return driver


def input_number(driver, number_str):
    for attempt in range(1, MAX_RETRY + 1):
        try:
            element = WebDriverWait(driver, PAGE_LOAD_TIMEOUT).until(
                EC.presence_of_element_located((By.XPATH, XPATH))
            )
            element.click()
            element.send_keys(number_str)
            element.send_keys(Keys.RETURN)
            return True
        except (TimeoutException, NoSuchElementException) as e:
            print(f"  [재시도 {attempt}/{MAX_RETRY}] 요소 탐색 실패: {e}")
            time.sleep(0.5)
        except WebDriverException as e:
            print(f"  [재시도 {attempt}/{MAX_RETRY}] WebDriver 오류: {e}")
            time.sleep(0.5)
    print(f"  [SKIP] {number_str} - {MAX_RETRY}회 재시도 후 실패")
    return False


def main():
    print("Chrome 디버그 세션에 연결 중...")
    driver = connect_to_chrome()
    print("연결 완료. Ctrl+C 로 중단할 수 있습니다.\n")

    cycle = 0
    total_count = 0

    try:
        while True:
            cycle += 1
            numbers = [f"{n:03d}" for n in range(1000)]
            random.shuffle(numbers)
            print(f"=== 사이클 {cycle} 시작 (1000개) ===")

            for idx, num in enumerate(numbers, start=1):
                print(f"[사이클 {cycle}] {idx}/1000 → 입력: {num}", end="  ")

                success = input_number(driver, num)

                if success:
                    total_count += 1
                    print(f"(누적: {total_count})")
                    time.sleep(WAIT_AFTER_ENTER)

                    try:
                        driver.refresh()
                    except WebDriverException as e:
                        print(f"  [경고] 새로고침 실패: {e}")

                    time.sleep(WAIT_AFTER_REFRESH)
                else:
                    print()

            print(f"=== 사이클 {cycle} 완료 / 누적 입력 수: {total_count} ===\n")

    except KeyboardInterrupt:
        print(f"\n\n중단됨. 총 {cycle}사이클, 누적 입력 수: {total_count}")
    finally:
        print("종료.")


if __name__ == "__main__":
    main()
