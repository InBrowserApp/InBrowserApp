export const example = `<testsuites>
  <testsuite name="checkout">
    <testcase name="test_total" classname="CartTest" time="0.25">
      <failure type="AssertionError" message="Expected 42">Expected: 42
Received: 40
  at CartTest.test_total (cart.test.ts:27)</failure>
    </testcase>
    <testcase name="test_coupon" classname="CartTest" time="0.07" />
    <testcase name="test_checkout" classname="OrderTest" time="1.2">
      <error type="TimeoutError" message="Request timed out" />
    </testcase>
  </testsuite>
  <testsuite name="catalog">
    <testcase name="test_search" classname="SearchTest" time="0.05" />
    <testcase name="test_sort" classname="SearchTest"><skipped message="Pending" /></testcase>
  </testsuite>
</testsuites>`
