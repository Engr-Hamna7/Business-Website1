import { biLoggerFactory } from "wix-private";

const msid = "21392153-a1c2-46e6-ad27-1ec786faad4f";
// Replace with the MSID of your site!

export async function fireBIEvent(src, group_name, evid, fields) {
  const biLogger = biLoggerFactory(group_name, src, { msid });

  try {
    const biEventObject = {
      evid,
      ...fields,
    };
    await biLogger.log(biEventObject);
    console.log("BI Event Fired, fields: ", biEventObject);
  } catch (err) {
    console.error(`Failed to fireBIEvent -err- ${err}`);
  }
}
