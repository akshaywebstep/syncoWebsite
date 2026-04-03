import React from "react";
import { useLocation } from "react-router-dom";
import CommonBenefits from "../../../Common/CommonBenefits";
import { GetBenefitsData } from "../../../Common/GetBenefitData";

const Benefits = () => {
  const { pathname } = useLocation();
  const { bannerImg, heading,logoImage, isCenter, highlightText, subHeading,subHeading2, benefits  } =
    GetBenefitsData(pathname);

  return (
    <CommonBenefits
      bannerImg={bannerImg}
      heading={heading}
      logoImage={logoImage}
      highlightText={highlightText}
      subHeading={subHeading}
      subHeading2={subHeading2}
      benefits={benefits}
      isCenter={isCenter}
    />
  );
};

export default Benefits;
