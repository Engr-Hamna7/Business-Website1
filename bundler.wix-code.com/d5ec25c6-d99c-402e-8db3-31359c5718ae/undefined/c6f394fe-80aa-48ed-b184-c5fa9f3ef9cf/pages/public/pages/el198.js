import { query } from "wix-data";
import { timeline } from "wix-animations";

$w.onReady(function () {
  return setCollection();
});

////////////////////

function setCollection() {
  return query("@wix-platform/wix-platform/CollapsibleList")
    .ascending("order")
    .find()
    .then((results) => {
      setRepeater(results.items);
    });
}

async function setRepeater(queryResults) {
  $w("#Repeater").data = queryResults;

  $w("#Repeater").onItemReady(($item, itemData, index) => {
    // Sets Icon Timeline
    let currentTimeline = timeline().add($item("#itemIcon"), {
      duration: 250,
      rotate: 135,
      easing: "easeOutSine",
    });

    // Sets Repeater data.
    //$item("#ItemButton").label = itemData.itemTitle;
    $item("#ItemHeading").text = itemData.itemTitle;
    $item("#ItemDescription").html = itemData.itemDescription;

    // Button aria-expanded initialization.
    $item("#ItemButton").accessibility.ariaAttributes.expanded = false;
    $item("#ItemButton").accessibility.ariaAttributes.describedBy =
      $item("#ItemHeading");

    // Expand the first item
    if (index === 0) {
      if ($widget.props.openFirstQuestion) {
        currentTimeline.play();
        $item("#ItemDescriptionCTN")
          .expand()
          .then(() => {
            $item("#ItemButton").accessibility.ariaAttributes.expanded = true;
          });
      } else {
        currentTimeline.reverse();
        $item("#ItemDescriptionCTN")
          .collapse()
          .then(() => {
            $item("#ItemButton").accessibility.ariaAttributes.expanded = true;
          });
      }
    }

    // On-Click fucntions.
    $item("#ItemButton").onClick(() => {
      if (!$item("#ItemDescriptionCTN").isVisible) {
        currentTimeline.play();
        $item("#ItemDescriptionCTN")
          .expand()
          .then(() => {
            $item("#ItemButton").accessibility.ariaAttributes.expanded = true;
          });
      } else {
        currentTimeline.reverse();
        $item("#ItemDescriptionCTN")
          .collapse()
          .then(() => {
            $item("#ItemButton").accessibility.ariaAttributes.expanded = false;
          });
      }
    });
  });
}

////////////////////

$widget.onPropsChanged((oldProps, newProps) => {
  if (!newProps.openFirstQuestion) {
    $w("#Repeater").forEachItem(($item, itemData, index) => {
      // Expand the first item
      if (index === 0) {
        let currentTimeline = timeline().add($item("#itemIcon"), {
          duration: 250,
          rotate: 0,
          easing: "easeOutSine",
        });

        currentTimeline.play();
        $item("#ItemDescriptionCTN")
          .collapse()
          .then(() => {
            $item("#ItemButton").accessibility.ariaAttributes.expanded = true;
          });
      }
    });
  } else {
    $w("#Repeater").forEachItem(($item, itemData, index) => {
      // Expand the first item
      if (index === 0) {
        let currentTimeline = timeline().add($item("#itemIcon"), {
          duration: 250,
          rotate: 135,
          easing: "easeOutSine",
        });

        currentTimeline.play();
        $item("#ItemDescriptionCTN")
          .expand()
          .then(() => {
            $item("#ItemButton").accessibility.ariaAttributes.expanded = true;
          });
      }
    });
  }
});
