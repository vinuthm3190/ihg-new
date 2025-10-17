import { Logger } from "../../../../../common/logger/Logger";
import { PollUtil } from "../../../../../common/utils/helper/PollUtil";
import { TrackingMetricUtil } from "../../../../../common/utils/helper/TrackingMetricUtil";

let pollUtil = new PollUtil("2025-32", "B", "Payment page", 100);
let trackingMetricUtil = new TrackingMetricUtil("2025-32", "B", "Payment page");
const logger = new Logger("Payment page");
function raiseTargetAnalyticsEvent(message: string, isFailed: boolean): void {
  if (isFailed) {
    logger.info("raising failed event for 2025-32.B with message : " + message);
    trackingMetricUtil.activityFailed("Exp B", "2025-32", message);
  } else {
    logger.info(
      "raising success event for 2025-32.B with message : " + message
    );
    trackingMetricUtil.activitySuccess("Exp B", "2025-32", message);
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

  createSingInBanner() {
    try {
      let isSingInBannerExist = document.querySelector(".tao-signin-banner");
      if (!!isSingInBannerExist) {
        return;
      }
      const singInIConSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
<g clip-path="url(#clip0_2199_38717)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M15.9431 8.55036L15.9542 24.8398H16.9507L16.9348 0.839844H15.9374V1.01718C15.9374 4.37591 15.632 7.54817 14.2221 9.78055L14.2175 4.05592H13.2201V4.23326C13.2201 5.62697 12.4427 7.83771 11.2666 9.72395C10.611 10.7752 9.92177 11.5946 9.24833 12.1493C8.57295 12.7056 7.92808 12.9839 7.35727 12.9839H7.17993V13.9804H7.35727C9.94103 13.9804 11.8378 13.3343 13.2283 12.2971L13.2369 22.3705H14.2335L14.2236 11.4006C14.9967 10.5649 15.5487 9.58507 15.9431 8.55036ZM13.2269 11.0092C12.4459 11.7631 11.4413 12.3339 10.149 12.6631C11.3949 11.5192 12.4876 9.78193 13.2247 8.08579L13.2269 11.0092Z" fill="white"/>
</g>
<defs>
<clipPath id="clip0_2199_38717">
<rect width="24" height="24" fill="white" transform="translate(0 0.659668)"/>
</clipPath>
</defs>
</svg>`;
      // Create main Banner div
      const signinSection = document.createElement("div");
      signinSection.className = "tao-signin-banner";

      // Create paragraph
      const paragraph = document.createElement("p");
      paragraph.className = "tao-signin-text";
      // Create text before link
      const text1 = document.createElement("span");
      text1.className = "tao-already-member";
      text1.textContent = "Already a Member? ";
      // Create link element
      const link = document.createElement("span");
      link.className = "signin-link";
      link.textContent = "Sign in";
      // Create text after link
      const text2 = document.createElement("span");
      text2.className = "tao-book-faster";
      text2.textContent = " to book faster, or fill in your information below.";
      // Append all to paragraph
      paragraph.appendChild(text1);
      paragraph.appendChild(link);
      paragraph.appendChild(text2);

      // Create button
      const singInButton = document.createElement("button");
      singInButton.className = "signin-button";

      // Add arrow and text inside button
      const arrow = document.createElement("span");
      arrow.innerHTML = singInIConSVG;
      const btnText = document.createTextNode(" Sign in");
      singInButton.appendChild(arrow);
      singInButton.appendChild(btnText);

      // Add click events
      link.addEventListener("click", () => {
        let loginState: any = document.querySelector(".logIn .login-signin");
        loginState.click();
      });

      singInButton.addEventListener("click", () => {
        let loginState: any = document.querySelector(".logIn .login-signin");
        loginState.click();
      });
      // Append paragraph and button to main div
      signinSection.appendChild(paragraph);
      signinSection.appendChild(singInButton);

      const exlicitContent = document.querySelector(".explicit-guest-section");
      exlicitContent?.parentNode?.insertBefore(signinSection, exlicitContent);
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
        this.createSingInBanner();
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
  logger.log("Exception on Test 2025-32 Exp B: " + e);
  raiseTargetAnalyticsEvent("Failed - Error " + e, true);
}
function isPaymentPage(): boolean {
  let isPaymentsPage: any = location.href.indexOf("pay/payments") != -1;
  let welcomeTitle: any = document.querySelector(".explicit-guest-section");
  return isPaymentsPage && !!welcomeTitle;
}
