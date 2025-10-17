export class PollUtil {
  TEST_ID: string;
  TEST_EXP: string;
  TEST_NAME: string;
  duration: number;

  constructor(
    testId: string,
    testExp: string,
    testName: string,
    duration: any
  ) {
    this.TEST_ID = testId;
    this.TEST_EXP = testExp;
    this.TEST_NAME = testName;
    this.duration = duration;
  }

  /*****
   * Because of dynamic element rendering times, this function serves to continuously check for presence of specified
   * elements on the page to prevent undefined or null errors thrown when querying for those elements.
   *
   * runPoll Calculation:
   *      pollLimit / (one-second-in-milliseconds / runPollDuration) = # of seconds
   *      100 / (1000 / runPollDuration) = # of seconds
   *      runPollDuration is the number we typically adjust in our tests. It is the increment in milliseconds for how
   *          often runPoll executes a check for elements being present.
   * Examples:
   *      A run poll duration of 50 would be:
   *      100 / (1000 / 50) = 5 seconds with the runPoll checking for elements every 50 milliseconds (20 checks per second)
   *
   *      A run poll duration of 100 would be:
   *      100 / (1000 / 100) = 10 seconds with the runPoll checking for elements every 100 milliseconds (10 checks per second)
   *
   *      A run poll duration of 200 would be:
   *      100 / (1000 / 200) = 20 seconds with the runPoll checking for elements every 200 milliseconds (5 checks per second)
   *
   *      A run poll duration of 500 would be:
   *      100 / (1000 / 500) =  50 seconds with the runPoll checking for elements every 500 milliseconds (2 checks per second)
   *
   *      A run poll duration of 1000 would be:
   *      100 / (1000 / 1000) = 100 seconds with the runPoll checking for elements every second
   *
   * @param pollCondition - Function returning elements being queried (elements being checked for their presence on page.
   * @param pollFunction - Function containing all of the Test Offer functionality executed on the page (where our test.
   * @param duration - The interval and duration of which the runPoll does its incremental checks and for how long.
   * @param count - The correlation of times the check for the elements is done.
   * @param failureCallback - The function executed when runPoll fails (when the elements are not present). This is
   *      typically just the console log stating the runPoll failed.
   */
  runPoll(
    pollCondition: any,
    pollFunction: any,
    duration = this.duration,
    count: any,
    failureCallback: any
  ): void {
    let pollLimit = 100;
    duration = duration || 50;
    count = count || 0;
    failureCallback =
      failureCallback ||
      (() => {
        console.log(
          "TAO - " + this.TEST_ID + "." + this.TEST_EXP + " poll timed out"
        );
      });
    if (pollCondition()) {
      pollFunction();
    } else {
      if (count > pollLimit) {
        failureCallback();
      } else {
        count++;
        setTimeout(() => {
          this.runPoll(
            pollCondition,
            pollFunction,
            duration,
            count,
            failureCallback
          );
        }, duration);
      }
    }
  }
}
