"use client";

import { useState } from "react";

const STORAGE_KEY = "archmaster-sg-registrations";

const products = [
  "ArchMaster Standard",
  "ArchMaster Pro",
  "ArchMaster Enterprise"
];

const roles = ["Homeowner", "Designer", "Builder"];

const isoLocationCodes = [
  "AF",
  "AX",
  "AL",
  "DZ",
  "AS",
  "AD",
  "AO",
  "AI",
  "AQ",
  "AG",
  "AR",
  "AM",
  "AW",
  "AU",
  "AT",
  "AZ",
  "BS",
  "BH",
  "BD",
  "BB",
  "BY",
  "BE",
  "BZ",
  "BJ",
  "BM",
  "BT",
  "BO",
  "BQ",
  "BA",
  "BW",
  "BV",
  "BR",
  "IO",
  "BN",
  "BG",
  "BF",
  "BI",
  "CV",
  "KH",
  "CM",
  "CA",
  "KY",
  "CF",
  "TD",
  "CL",
  "CN",
  "CX",
  "CC",
  "CO",
  "KM",
  "CG",
  "CD",
  "CK",
  "CR",
  "CI",
  "HR",
  "CU",
  "CW",
  "CY",
  "CZ",
  "DK",
  "DJ",
  "DM",
  "DO",
  "EC",
  "EG",
  "SV",
  "GQ",
  "ER",
  "EE",
  "SZ",
  "ET",
  "FK",
  "FO",
  "FJ",
  "FI",
  "FR",
  "GF",
  "PF",
  "TF",
  "GA",
  "GM",
  "GE",
  "DE",
  "GH",
  "GI",
  "GR",
  "GL",
  "GD",
  "GP",
  "GU",
  "GT",
  "GG",
  "GN",
  "GW",
  "GY",
  "HT",
  "HM",
  "VA",
  "HN",
  "HK",
  "HU",
  "IS",
  "IN",
  "ID",
  "IR",
  "IQ",
  "IE",
  "IM",
  "IL",
  "IT",
  "JM",
  "JP",
  "JE",
  "JO",
  "KZ",
  "KE",
  "KI",
  "KP",
  "KR",
  "KW",
  "KG",
  "LA",
  "LV",
  "LB",
  "LS",
  "LR",
  "LY",
  "LI",
  "LT",
  "LU",
  "MO",
  "MG",
  "MW",
  "MY",
  "MV",
  "ML",
  "MT",
  "MH",
  "MQ",
  "MR",
  "MU",
  "YT",
  "MX",
  "FM",
  "MD",
  "MC",
  "MN",
  "ME",
  "MS",
  "MA",
  "MZ",
  "MM",
  "NA",
  "NR",
  "NP",
  "NL",
  "NC",
  "NZ",
  "NI",
  "NE",
  "NG",
  "NU",
  "NF",
  "MK",
  "MP",
  "NO",
  "OM",
  "PK",
  "PW",
  "PS",
  "PA",
  "PG",
  "PY",
  "PE",
  "PH",
  "PN",
  "PL",
  "PT",
  "PR",
  "QA",
  "RE",
  "RO",
  "RU",
  "RW",
  "BL",
  "SH",
  "KN",
  "LC",
  "MF",
  "PM",
  "VC",
  "WS",
  "SM",
  "ST",
  "SA",
  "SN",
  "RS",
  "SC",
  "SL",
  "SG",
  "SX",
  "SK",
  "SI",
  "SB",
  "SO",
  "ZA",
  "GS",
  "SS",
  "ES",
  "LK",
  "SD",
  "SR",
  "SJ",
  "SE",
  "CH",
  "SY",
  "TW",
  "TJ",
  "TZ",
  "TH",
  "TL",
  "TG",
  "TK",
  "TO",
  "TT",
  "TN",
  "TR",
  "TM",
  "TC",
  "TV",
  "UG",
  "UA",
  "AE",
  "GB",
  "UM",
  "US",
  "UY",
  "UZ",
  "VU",
  "VE",
  "VN",
  "VG",
  "VI",
  "WF",
  "EH",
  "YE",
  "ZM",
  "ZW"
];

const locationNames = new Intl.DisplayNames(["en"], { type: "region" });
const countries = isoLocationCodes.map((code) => locationNames.of(code)).sort((a, b) => a.localeCompare(b));

export default function RegistrationForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const registrations = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    registrations.push({ ...data, createdAt: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
    form.reset();
    setStatus("Registration received.");
  }

  return (
    <form className="register-form" id="registrationForm" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="fullName">
          Full Name
          <input id="fullName" name="fullName" autoComplete="name" required />
        </label>
        <label htmlFor="email">
          Email
          <input id="email" type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label htmlFor="phone">
          Phone
          <input id="phone" name="phone" autoComplete="tel" required />
        </label>
        <label htmlFor="role">
          Role
          <select id="role" name="role" required defaultValue="">
            <option value="">Select</option>
            {roles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-row">
        <label htmlFor="location">
          Location
          <select id="location" name="location" required defaultValue="">
            <option value="">Select Location</option>
            {countries.map((country) => (
              <option key={country}>{country}</option>
            ))}
          </select>
        </label>
        <label htmlFor="inviteCode">
          Invite / Discount Code
          <input id="inviteCode" name="inviteCode" autoComplete="off" />
        </label>
      </div>
      <label className="full" htmlFor="product">
        Product
        <select id="product" name="product" required defaultValue="">
          <option value="">Select</option>
          {products.map((product) => (
            <option key={product}>{product}</option>
          ))}
        </select>
      </label>
      <label className="consent full" htmlFor="consent">
        <input id="consent" type="checkbox" name="consent" required />
        <span>I agree to be contacted about ArchMaster Singapore.</span>
      </label>
      <div className="submit-row">
        <button className="submit-button" type="submit">
          Submit Registration
        </button>
        <p className="form-status" id="formStatus" aria-live="polite">
          {status}
        </p>
      </div>
    </form>
  );
}
