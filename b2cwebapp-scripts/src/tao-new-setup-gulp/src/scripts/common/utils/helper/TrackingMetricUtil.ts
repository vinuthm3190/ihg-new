export class TrackingMetricUtil {
  TEST_ID: string;
  TEST_EXPERIENCE: string;
  TEST_NAME: string;

  constructor(testId: string, testExperience: string, testName: string) {
    this.TEST_ID = testId;
    this.TEST_EXPERIENCE = testExperience;
    this.TEST_NAME = testName;
  }
  /**
   *    activityFailed - to track any errors on TAO Activity
   */
  activityFailed(
    experienceName: string,
    activityName: string,
    errorMessage: string
  ): void {
    let data = {
      experienceName: experienceName,
      activityName: activityName,
      errorType: errorMessage,
    };

    window.dispatchEvent(
      new CustomEvent("target-fail-tracking-for-analytics", {
        detail: data,
      })
    );
  }

  /**
   *    activitySuccess - to track TAO Activity - successful rendering to users
   */

  activitySuccess(
    experienceName: string,
    activityName: string,
    successMessage: string
  ): void {
    let data = {
      experienceName: experienceName,
      activityName: activityName,
      successMessage: successMessage,
    };

    window.dispatchEvent(
      new CustomEvent("target-success-tracking-for-analytics", {
        detail: data,
      })
    );
  }

  /*****
   * This function fires custom analytics tracking metrics.
   *
   * @param eventName - Name of CustomEvent raised for analytics.
   * @param linkName - Name of cta.
   * @param duration - Set default as 2000 milliseconds. Adjust as needed per Story.
   * @param hrefLink - Destination link for cta.
   */
  triggerMetric(
    eventName: string,
    linkName: string,
    duration: number = 2000,
    hrefLink?: string
  ): void {
    let data = {
      experienceName: this.TEST_NAME,
      linkName: linkName,
    };

    window.dispatchEvent(
      new CustomEvent(eventName, {
        detail: data,
      })
    );

    if (duration > 0) {
      setTimeout(function () {
        window.open(hrefLink);
      }, duration);
    }
  }
}
