import { Logger } from "../../../../../common/logger/Logger";
import { PollUtil } from "../../../../../common/utils/helper/PollUtil";
import { TrackingMetricUtil } from "../../../../../common/utils/helper/TrackingMetricUtil";

let pollUtil = new PollUtil("2025-32", "C", "Payment page", 100);
let trackingMetricUtil = new TrackingMetricUtil("2025-32", "C", "Payment page");
const logger = new Logger("Payment page");
function raiseTargetAnalyticsEvent(message: string, isFailed: boolean): void {
  if (isFailed) {
    logger.info("raising failed event for 2025-32.C with message : " + message);
    trackingMetricUtil.activityFailed("Exp C", "2025-32", message);
  } else {
    logger.info(
      "raising success event for 2025-32.C with message : " + message
    );
    trackingMetricUtil.activitySuccess("Exp C", "2025-32", message);
  }
}
export class Imp_2025_32 {
  ///////Analytics Realted
  loaded = "loaded";
  isLoaded = false;
  changesApplied = "Changes Applied";
  isChanges = false;
  noChangesApplied = "Changes Not Applied";
  isNoChanges = false;
  ///////Mutation Observer//////////
  paymentPageObsever: MutationObserver;
  timer;
  constructor() {}

  isMobile(): boolean {
    try {
      if (window.innerWidth <= 767) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      logger.log(`error in "isMobile" func and error is ${error}`);
      return false;
    }
  }

  insertAfter(referenceNode, newNode) {
    referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
  }

  /**
   *Mutation Observer When Page Update
   */
  paymentPageMutationObserver() {
    try {
      // let target = jQuery('.payments .left-column');
      let target = document.querySelector("app-payments-view");

      if (target == null) {
        return;
      }
      const callBack = () => {
        // this.paymentPageObsever.disconnect();
        this.timer = setTimeout(() => {
          let explicitCondition = document.querySelector(
            "app-payments-view .welcome-title"
          );
          if (!!explicitCondition) {
            let isSingInBannerExist =
              document.querySelector(".tao-signin-banner");
            isSingInBannerExist?.remove();
          }
        }, 500);
      };
      const config: MutationObserverInit = {
        attributes: true,
        childList: true,
        subtree: true,
      };
      if (this.paymentPageObsever != undefined) {
        this.paymentPageObsever.disconnect();
      }
      this.paymentPageObsever = new MutationObserver(callBack);
      this.paymentPageObsever.observe(target, config);
    } catch (error) {
      logger.log(
        `error in paymentPageMutationObserver func and error is ${error.message}`
      );
      raiseTargetAnalyticsEvent(
        `error in paymentPageMutationObserver func and error is ${error.message}`,
        true
      );
    }
  }

  createSingInBannerToCorner() {
    try {
      let isSingInBannerExist = document.querySelector(".tao-signin-banner");
      if (!!isSingInBannerExist) {
        return;
      }

      // Create main Banner div
      const signinSection = document.createElement("div");
      signinSection.className = "tao-signin-banner";

      //////////// guest Information for xsvp only////
      const toaGuest = document.createElement("span");
      toaGuest.className = "tao-guest-info";
      toaGuest.textContent = "Guest Information";
      // Create paragraph
      const paragraph = document.createElement("p");
      paragraph.className = "tao-signin-text";

      // Create link element
      const link = document.createElement("span");
      link.className = "signin-link";
      link.textContent = "Sign in";
      // Create text after link
      const text2 = document.createElement("span");
      text2.className = "tao-book-faster";
      text2.textContent = " to book faster";
      // Append all to paragraph
      paragraph.appendChild(link);
      paragraph.appendChild(text2);
      // Add click events
      link.addEventListener("click", () => {
        let loginState: any = document.querySelector(".logIn .login-signin");
        loginState.click();
      });

      // Append paragraph and button to main div
      signinSection.appendChild(paragraph);
      if (!!this.isMobile()) {
        signinSection.appendChild(toaGuest);
      }

      const exlicitContent = document.querySelector(".explicit-guest-section");
      exlicitContent?.prepend(signinSection);
      //exlicitContent?.parentNode?.insertBefore(signinSection, exlicitContent);
      ////Append top of the page///
    } catch (error) {
      logger.log(`error in createSingInBanner func and error is ${error}`);
      raiseTargetAnalyticsEvent(
        `error in createSingInBanner func and error is ${error}`,
        true
      );
    }
  }

  executeTest() {
    try {
      if (!this.isLoaded) {
        raiseTargetAnalyticsEvent(this.loaded, false);
        this.isLoaded = true;
      }
      setTimeout(() => {
        this.createSingInBannerToCorner();
        this.paymentPageMutationObserver();
      }, 200);

      if (!this.isChanges) {
        raiseTargetAnalyticsEvent(this.changesApplied, false);
        this.isChanges = true;
      }
      document.querySelector("body")?.classList.add("tao-2025-32-test");
      //}
    } catch (error) {
      logger.log(`error in executeTest func and error is ${error}`);
      raiseTargetAnalyticsEvent(
        `error in executeTest func and error is ${error}`,
        true
      );
    }
  }
}

/////////Execute Poll Condition////
/*******
Offer execution
*******/
try {
  pollUtil.runPoll(
    () => {
      // return PaymentCommonMethod.isPaymentPage();
      return isPaymentPage();
    },
    () => {
      logger.log("Poll success");
      let testOffer = new Imp_2025_32();
      testOffer.executeTest();
    },
    100,
    0,
    () => {
      logger.log("Poll failed");
      raiseTargetAnalyticsEvent("Failed - Poll Failed", true);
    }
  );
} catch (e) {
  logger.log("Exception on Test 2025-32 Exp C: " + e);
  raiseTargetAnalyticsEvent("Failed - Error " + e, true);
}
function isPaymentPage(): boolean {
  let isPaymentsPage: any = location.href.indexOf("pay/payments") != -1;
  let welcomeTitle: any = document.querySelector(".explicit-guest-section");
  return isPaymentsPage && !!welcomeTitle;
}
