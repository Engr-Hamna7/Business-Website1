import { fireCTABIEvent, fireScrollEvent } from "public/bi-events.js";
import wixLocation from "wix-location";

const pageCTAs = [
  {
    btnBoxId: "#boxA",
    btnLcation: "top fold",
  },
  {
    btnBoxId: "#boxB",
    btnLcation: "second fold",
  },
  {
    btnBoxId: "#boxC",
    btnLcation: "third fold",
  },
  {
    btnBoxId: "#boxD",
    btnLcation: "fourth fold",
  },
  {
    btnBoxId: "#boxE",
    btnLcation: "fifth fold",
  },
  {
    btnBoxId: "#boxF",
    btnLcation: "Seventh fold",
  },
  {
    btnBoxId: "#boxG",
    btnLcation: "Seventh fold",
  },
  {
    btnBoxId: "#boxHow",
    btnLcation: "Sixth fold",
  },
  {
    btnBoxId: "#boxYour",
    btnLcation: "Sixth fold",
  },
  {
    btnBoxId: "#boxCome",
    btnLcation: "Sixth fold",
  },
  {
    btnBoxId: "#boxH",
    btnLcation: "bottom fold",
  },
  {
    btnBoxId: "#boxConstruction",
    btnLcation: "buttonConstruction",
  },
  {
    btnBoxId: "#boxFitness",
    btnLcation: "buttonFitness",
  },
  {
    btnBoxId: "#boxCoaching",
    btnLcation: "buttonCoaching",
  },
  {
    btnBoxId: "#boxRealEstate",
    btnLcation: "buttonRealState",
  },
  {
    btnBoxId: "#boxSalon",
    btnLcation: "buttonSalon",
  },
  {
    btnBoxId: "#boxTravel",
    btnLcation: "buttonTravel",
  },
];

$w.onReady(function () {
  initBIEvents();
});

function initBIEvents() {
  pageCTAs.forEach((obj) => {
    const buttonBox = $w(obj.btnBoxId);
    console.log(buttonBox);
    const button = buttonBox.children[0];

    buttonBox.onClick(() => {
      fireButtonsBIEvents(button.label, obj.btnLcation, button.link);
    });
  });

  $w("#columnStrip18").onViewportEnter(() => {
    fireScrollEvent(19, 125102, { lp_name: "Small business gate" });
  });
}

function fireButtonsBIEvents(btnLabel, btnLcation, btnLink) {
  const biFields = {
    button_name: btnLabel,
    page_url: wixLocation.url,
    is_valid: true,
    additional_info: btnLcation,
    target_url: btnLink,
    topic: "Small business gate",
  };

  fireCTABIEvent(19, 703, biFields);
}
