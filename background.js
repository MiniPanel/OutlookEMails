const CASE_MENU_ID = "send-case-update";

const CC_EMAIL = "hpspacpschat@hp.com";

const COUNTRY_CONFIG = {
  ANZ: {
    title: "ANZ",
    to: "sp-hpcs-cm-resourceadmin@hp.com",
    greeting: "Hello Team"
  },
  MY: {
    title: "Malaysia",
    to: "myonsite.resourceadmin@hp.com",
    greeting: "Hello Team"
  },
  SG: {
    title: "Singapore",
    to: "sg.resourceadmin@hp.com",
    greeting: "Hello Team"
  },
  PH: {
    title: "Philippines",
    to: "sneha.k@hp.com;yuvetha.balakrishnan@hp.com;revathi.s.kumar@hp.com;sumitb@hp.com",
    greeting: "Hello leads"
  }
};

// Create parent + child menu items
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: CASE_MENU_ID,
    title: "Send Case Update",
    contexts: ["selection"]
  });

  Object.entries(COUNTRY_CONFIG).forEach(([id, cfg]) => {
    chrome.contextMenus.create({
      id,
      parentId: CASE_MENU_ID,
      title: cfg.title,
      contexts: ["selection"]
    });
  });
});

// Handle menu click
chrome.contextMenus.onClicked.addListener((info) => {
  if (!info.selectionText) return;

  const config = COUNTRY_CONFIG[info.menuItemId];
  if (!config) return;

  const subject = encodeURIComponent(info.selectionText.trim());

  const body = encodeURIComponent(
`${config.greeting},

Customer is looking for an update on the subjected case ID.
Please do help with an update for the same, as soon as possible.`
  );

  const mailtoUrl =
    `mailto:${config.to}` +
    `?cc=${encodeURIComponent(CC_EMAIL)}` +
    `&subject=${subject}` +
    `&body=${body}`;

  chrome.tabs.create({ url: mailtoUrl });
});
