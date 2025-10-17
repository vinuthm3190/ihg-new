import { Logger } from "../../logger/Logger";

enum LogInTypes {
  Anonymus = "anonymus",
  Implicit = "implicit",
  Explicit = "explicit",
}
const logger = new Logger("CrrUtils");
export class CrrUtils {
  ////////////Check Some basic Information Avaialable on CRR page or not///////////

  isCRRPage(): boolean {
    try {
      if (
        typeof jQuery == "function" &&
        location.pathname.indexOf("/find-hotels/select-roomrate") != -1 &&
        document.querySelector("app-room-rate-list") &&
        document.querySelector("app-room-rate-item")
      ) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
  }
  ////////////////get destination Name///////////
  static getDestinationName(): string | null {
    try {
      let destinationName: any = $(
        ".destination-layout input#dest-input"
      ).val();
      return destinationName;
    } catch (error) {
      logger.log(`error getDestinationName func and error is ${error}`);
      return null;
    }
  }

  ///////get checkInDate and CheckOut Date as per the us/gb based in DD-MM-YYYY format///////////
  static getCheckInAndCheckOutDate() {
    try {
      let checkInDateFormate: any;
      let checkOutDateFormate: any;
      let checkInDateSelected: any = (window as any).trackingJson.checkInDate;
      let checkOutDateSelected: any = (window as any).trackingJson.checkOutDate;
      if (!!checkInDateSelected && !!checkOutDateSelected) {
        let fromDateArr = checkInDateSelected.split("/");
        let toDateArr = checkOutDateSelected.split("/");
        if (location.pathname.indexOf("us") != -1) {
          let zeroIndexCheckIn = fromDateArr[0];
          let oneIndexChekIn = fromDateArr[1];
          let zeroIndexCheckOut = toDateArr[0];
          let oneIndexCheckOut = toDateArr[1];
          /////CheckIn/////
          if (fromDateArr[0].length == 1) {
            zeroIndexCheckIn = "0" + fromDateArr[0];
          }
          if (fromDateArr[1].length == 1) {
            oneIndexChekIn = "0" + fromDateArr[1];
          }

          ///////////CheckOut///////
          if (toDateArr[0].length == 1) {
            zeroIndexCheckOut = "0" + toDateArr[0];
          }
          if (toDateArr[1].length == 1) {
            oneIndexCheckOut = "0" + toDateArr[1];
          }
          checkInDateFormate = `${fromDateArr[2]}-${zeroIndexCheckIn}-${oneIndexChekIn}T00:00:00.000Z`;
          checkOutDateFormate = `${toDateArr[2]}-${zeroIndexCheckOut}-${oneIndexCheckOut}T00:00:00.000Z`;
        } else if (location.pathname.indexOf("gb") != -1) {
          let zeroIndexCheckIn = fromDateArr[0];
          let oneIndexChekIn = fromDateArr[1];
          let zeroIndexCheckOut = toDateArr[0];
          let oneIndexCheckOut = toDateArr[1];
          /////CheckIn/////
          if (fromDateArr[0].length == 1) {
            zeroIndexCheckIn = "0" + fromDateArr[0];
          }
          if (fromDateArr[1].length == 1) {
            oneIndexChekIn = "0" + fromDateArr[1];
          }
          ///////////CheckOut///////
          if (toDateArr[0].length == 1) {
            zeroIndexCheckOut = "0" + toDateArr[0];
          }
          if (toDateArr[1].length == 1) {
            oneIndexCheckOut = "0" + toDateArr[1];
          }
          checkInDateFormate = `${fromDateArr[2]}-${zeroIndexCheckIn}-${oneIndexChekIn}T00:00:00.000Z`;
          checkOutDateFormate = `${toDateArr[2]}-${zeroIndexCheckOut}-${oneIndexCheckOut}T00:00:00.000Z`;
        } else {
          let zeroIndexCheckIn = fromDateArr[0];
          let oneIndexChekIn = fromDateArr[1];

          let zeroIndexCheckOut = toDateArr[0];
          let oneIndexCheckOut = toDateArr[1];
          ///////CheckIn////////
          if (fromDateArr[0].length == 1) {
            zeroIndexCheckIn = "0" + fromDateArr[0];
          }
          if (fromDateArr[1].length == 1) {
            oneIndexChekIn = "0" + fromDateArr[1];
          }
          ///////////CheckOut///////
          if (toDateArr[0].length == 1) {
            zeroIndexCheckOut = "0" + toDateArr[0];
          }
          if (toDateArr[1].length == 1) {
            oneIndexCheckOut = "0" + toDateArr[1];
          }
          checkInDateFormate = `${fromDateArr[2]}-${oneIndexChekIn}-${zeroIndexCheckIn}T00:00:00.000Z`;
          checkOutDateFormate = `${toDateArr[2]}-${oneIndexCheckOut}-${zeroIndexCheckOut}T00:00:00.000Z`;
        }
        return {
          checkInDate: checkInDateFormate,
          checkOutDate: checkOutDateFormate,
        };
      }
    } catch (error) {
      logger.log(`error getting checkInCheckOut  func and error is ${error}`);
      return null;
    }
  }

  //////////If Cash Option selected///////////////
  static isCashOptionSelected(): boolean {
    try {
      let selectedPriceOption: HTMLElement | any = document.querySelector(
        "app-standard-room-rate-filter app-price-type button.selected"
      );
      if (selectedPriceOption != null) {
        return (
          selectedPriceOption.textContent.trim() == "Cash" ||
          selectedPriceOption.textContent.trim() == "Money"
        );
      } else {
        return false;
      }
    } catch (error) {
      logger.log(`error in "isCashOptionSelected" func and error is ${error}`);
      return false;
    }
  }

  /////////////Getting  Rate Name From  Data Layer//////////////////////////
  getRateNameFromDataLayer(hotelName: any, RateCode: any): string {
    let rateName = "";
    try {
      let roomInformationDataLayer = (window as any).mvtCashRoomRates.filter(
        (rooms: any) =>
          rooms.roomRates.room.name.toLowerCase().trim() ===
          hotelName.toLowerCase().trim()
      );
      if (!!roomInformationDataLayer && roomInformationDataLayer.length > 0) {
        let rateInformationBasedOnRoom =
          roomInformationDataLayer[0].roomRates.rates.filter(
            (rates: any) => rates.code.trim() === RateCode.trim()
          );
        //s rateName = rateInformationBasedOnRoom[0].#e;
        rateName = rateInformationBasedOnRoom[0].offer.rate.name;
        return rateName;
      }
      return rateName;
    } catch (error) {
      logger.log(
        `error in "getRateNameFromDataLayer" func and error is ${error}`
      );
      return rateName;
    }
  }

  /////////////Auto-Clicking on  View price Button IF MultiRates/////////////////
  clickOnViewPrice(): void {
    try {
      let viewPriceButton;
      //viewPriceButton =('button[aria-label="View Prices"]');
      viewPriceButton = $("button.themeExpandableButton");
      if (viewPriceButton.length <= 0) {
        viewPriceButton = $("button.themeExpandableButton");
      }
      if (viewPriceButton.length <= 0) {
        if (
          $(".select-button-view-more-rate-container .preferRateDrawerToggle")
            ?.text()
            .trim() == "View more rates"
        ) {
          viewPriceButton = $(
            ".select-button-view-more-rate-container .preferRateDrawerToggle"
          );
        }
      }
      let that = this;
      viewPriceButton.trigger("click");
    } catch (error) {
      logger.log(`error in "clickOnViewPrice" func and error is ${error}`);
      throw new Error("Exception in clickOnViewPrice--" + error);
    }
  }
  //////////////Get Brand Color From the Hotel label/////////
  getBrandColorFromHeading(): string | null {
    try {
      let brandColor = $(
        '.room-rate-list-container Div[data-testid="hotel-label"]'
      ).css("color");
      return brandColor;
    } catch (error) {
      logger.log(
        `error in "getBrandColorFromHeading" func and error is ${error}`
      );
      return null;
    }
  }

  ///////////Getting Current Login Status/////////////
  getCurrentSignInstatus(): LogInTypes {
    try {
      let signInBtn = jQuery(".logIn-State:visible");
      switch (true) {
        case signInBtn.hasClass("logIn-anonymous"):
          return LogInTypes.Anonymus;
        case signInBtn.hasClass("logIn-implicit"):
        case signInBtn.hasClass("logIn-explicit"):
          return LogInTypes.Explicit;
        default:
          return LogInTypes.Anonymus;
      }
    } catch (error) {
      logger.log(`error in setSignInstatus func and error is ${error}`);
      //raiseTargetAnalyticsEvent(`error in set sign in status func and error is ${error}`, true);
      return LogInTypes.Anonymus;
    }
  }

  //////////////////Rate Code Text From Rate Code/////////
  matchRatePrefCode(rateCode: any): string | undefined {
    try {
      let ratePrefList: any;
      let rateCodeText: any;
      ratePrefList = document.querySelectorAll("input[data-ratecode]");
      if (!ratePrefList || ratePrefList.length == 0) {
        logger.log("rate code not available");
        return undefined;
      } else {
        if (rateCode === "6CBARC") {
          rateCodeText = "Best Available **";
        }
        if (rateCode === "APARP") {
          rateCodeText = "AARP Rate *";
        }
        if (rateCode === "IMGOV") {
          rateCodeText = "Government/Military Rate *";
        }
        if (rateCode === "IVANI") {
          rateCodeText = "Reward Nights *";
        }
        if (rateCode === "IDARP") {
          rateCodeText = "Senior Discount *";
        }
        return rateCodeText;
      }
    } catch (error) {
      logger.log(`error in matchRatePrefCode func and error is ${error}`);
    }
  }
}
