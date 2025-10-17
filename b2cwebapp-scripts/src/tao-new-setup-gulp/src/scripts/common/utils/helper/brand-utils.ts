import { Logger } from "../../logger/Logger";

export class BrandUtils {
  /////////////////////Get Brand Color///////////////
  static getBrandColor(): string | null {
    const logger = new Logger("BrandUtils");
    try {
      let brandCode: string;
      let brandColor: string;
      let location: string = window.location.pathname;
      const AllBrandColor: any = {
        ihg: " #d96932",
        "6c": "#d96932",
        cp: "#830051",
        ki: "#157DB4",
        cv: "#f47d30",
        cw: "#98002e",
        ex: "#002D72",
        hi: "#509E2F",
        ic: "#8e731b",
        in: "#00a599",
        ma: "#d96932",
        rs: "#7C80C0",
        sb: "#572700",
        ul: "#d31245",
        vn: "#de7c00",
        sp: "#231F20",
        nd: "#231F20",
        ct: "#231F20",
        va: "#25A1B2",
        re: "#003B49",
        vx: "#121212",
        ii: "#740316",
        sx: "#673065",
        we: "#A66659",
      };
      switch (true) {
        case location.indexOf("/holidayinn/") > -1:
          brandCode = "hi";
          break;
        case location.indexOf("/holidayinnexpress/") > -1:
          brandCode = "ex";
          break;
        case location.indexOf("/crowneplaza/") > -1:
          brandCode = "cp";
          break;
        case location.indexOf("/staybridge/") > -1:
          brandCode = "sb";
          break;
        case location.indexOf("/candlewood/") > -1:
          brandCode = "cw";
          break;
        case location.indexOf("/intercontinental/") > -1:
          brandCode = "ic";
          break;
        case location.indexOf("/atwellsuites/") > -1:
          brandCode = "we";
          break;
        case location.indexOf("/holidayinnclubvacations/") > -1:
          brandCode = "cv";
          break;

        case location.indexOf("/avidhotels/") > -1:
          brandCode = "va";
          break;
        case location.indexOf("/voco/") > -1:
          brandCode = "vx";
          break;
        case location.indexOf("/hualuxe/") > -1:
          brandCode = "ul";
          break;

        case location.indexOf("/evenhotels/") > -1:
          brandCode = "vn";
          break;
        case location.indexOf("/regent/") > -1:
          brandCode = "re";
          break;

        case location.indexOf("/kimptonhotels/") > -1:
          brandCode = "ki";
          break;
        case location.indexOf("/hotelindigo/") > -1:
          brandCode = "in";
          break;
        case location.indexOf("/sixsenses/") > -1:
          brandCode = "sx";
          break;
        default:
          brandCode = "6c";
          break;
        // which to return default
      }
      brandColor = AllBrandColor[brandCode];
      return brandColor;
    } catch (error) {
      logger.info('error in "getSiteBrandColor" func and error is ');
      return null;
    }
  }
}
