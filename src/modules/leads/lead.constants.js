const LEAD_STATUS = Object.freeze({

    NEW: "NEW",

    CONTACTED: "CONTACTED",

    QUALIFIED: "QUALIFIED",

    PROPOSAL_SENT: "PROPOSAL_SENT",

    NEGOTIATION: "NEGOTIATION",

    WON: "WON",

    LOST: "LOST",

    JUNK: "JUNK"

});

const LEAD_SOURCE = Object.freeze({

    WEBSITE: "Website",

    FACEBOOK: "Facebook",

    INSTAGRAM: "Instagram",

    WHATSAPP: "WhatsApp",

    GOOGLE: "Google",

    REFERRAL: "Referral",

    WALK_IN: "Walk In",

    PHONE: "Phone",

    EMAIL: "Email",

    EMPLOYEE: "Employee",

    ADVERTISEMENT: "Advertisement",

    TRADE_SHOW: "Trade Show",

    OTHER: "Other"

});

const LEAD_RATING = Object.freeze({

    HOT: "Hot",

    WARM: "Warm",

    COLD: "Cold"

});

module.exports = {

    LEAD_STATUS,

    LEAD_SOURCE,

    LEAD_RATING

};