
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import emailjs from "@emailjs/browser";

export type EnquiryFormValues = {
  name: string;
  email: string;
  mobile: string;
  product: string;
  country: string;
  state: string;
  comments: string;
};

const PRODUCTS = [
  "Grain",
  "Spices",
  "Coffee",
  "Sago and Starch",
  "Vegetables, Herbs and Leaves",
  "Chilli",
  "Groundnut",
  "Custom-built",
];

const COUNTRIES = [
  "India",
  "Afghanistan",
  "Albania",
  "Algeria",
  "American Samoa",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bermuda",
  "Bhutan",
  "Bolivia",
  "Bonaire, Sint Eustatius and Saba",
  "Bosnia and Herzegovina",
  "Botswana",
  "Bouvet Island",
  "Brazil",
  "British Indian Ocean Territory",
  "Brunei Darussalam",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Cayman Islands",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Christmas Island",
  "Cocos (Keeling) Islands",
  "Colombia",
  "Comoros",
  "Congo",
  "Congo, The Democratic Republic of the",
  "Cook Islands",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Curaçao",
  "Cyprus",
  "Czechia",
  "Côte d'Ivoire",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Falkland Islands (Malvinas)",
  "Faroe Islands",
  "Fiji",
  "Finland",
  "France",
  "French Guiana",
  "French Polynesia",
  "French Southern Territories",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Gibraltar",
  "Greece",
  "Greenland",
  "Grenada",
  "Guadeloupe",
  "Guam",
  "Guatemala",
  "Guernsey",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Heard Island and McDonald Islands",
  "Holy See (Vatican City State)",
  "Honduras",
  "Hong Kong",
  "Hungary",
  "Iceland",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Isle of Man",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jersey",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Macao",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Martinique",
  "Mauritania",
  "Mauritius",
  "Mayotte",
  "Mexico",
  "Micronesia, Federated States of",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Montserrat",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Caledonia",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "Niue",
  "Norfolk Island",
  "North Korea",
  "North Macedonia",
  "Northern Mariana Islands",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine, State of",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Pitcairn",
  "Poland",
  "Portugal",
  "Puerto Rico",
  "Qatar",
  "Romania",
  "Russian Federation",
  "Rwanda",
  "Réunion",
  "Saint Barthélemy",
  "Saint Helena, Ascension and Tristan da Cunha",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Martin (French part)",
  "Saint Pierre and Miquelon",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Sint Maarten (Dutch part)",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Georgia and the South Sandwich Islands",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Svalbard and Jan Mayen",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tokelau",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkmenistan",
  "Turks and Caicos Islands",
  "Tuvalu",
  "Türkiye",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "United States Minor Outlying Islands",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Venezuela",
  "Vietnam",
  "Virgin Islands, British",
  "Virgin Islands, U.S.",
  "Wallis and Futuna",
  "Western Sahara",
  "Yemen",
  "Zambia",
  "Zimbabwe",
  "Åland Islands"
];

const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const MAX_COMMENTS = 300;

/* ---------- EmailJS Configuration ---------- */

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/* ---------- Shared Class Strings ---------- */

const labelCls =
  "mb-2 block text-base text-white";

const fieldBase =
  "w-full border border-[#d9d0bd]/80 px-4 text-base text-[#0b2a21] outline-none transition " +
  "placeholder:text-[#0b2a21]/35 focus:border-[#f1ead8] focus:ring-1 focus:ring-[#f1ead8]";

const glassCls = "bg-[#d9d0bd]/45";

const inputCls = `${fieldBase} ${glassCls} h-12`;

const selectCls = `${fieldBase} h-12 appearance-none pr-11`;

const errorCls = "mt-1.5 text-[12px] text-[#e0533d]";

/* ---------- Required Indicator ---------- */

const Required = () => (
  <span className="ml-1 text-[#f1ead8]">*</span>
);

/* ---------- Select Chevron ---------- */

const Chevron = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    className={`pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 8l5 5 5-5" />
  </svg>
);

/* ---------- Component Props ---------- */

type Props = {
  className?: string;
};

/* ---------- Enquiry Form Component ---------- */

export default function EnquiryForm({ className = "" }: Props) {
  const [submitStatus, setSubmitStatus] = useState<
    "success" | "error" | null
  >(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    resetField,
    getValues,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      mobile: "",
      product: "",
      country: "",
      state: "",
      comments: "",
    },
  });

  /* ---------- Comments Character Counter ---------- */

  const country = watch("country");
  const isIndia = country === "India";

  const commentsLength = (watch("comments") ?? "").length;

  /* ---------- EmailJS Submission ---------- */

  const onSubmit: SubmitHandler<EnquiryFormValues> = async (values) => {
    setSubmitStatus(null);

    if (
      !EMAILJS_SERVICE_ID ||
      !EMAILJS_TEMPLATE_ID ||
      !EMAILJS_PUBLIC_KEY
    ) {
      console.error("EmailJS configuration is missing.");
      setSubmitStatus("error");
      return;
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          mobile: values.mobile,
          product: values.product,
          country: values.country,
          state: values.country === "India" ? values.state : "Not applicable",
          message: values.comments,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      reset();
      setSubmitStatus("success");

    } catch (error) {
      console.error("EmailJS submission failed:", error);
      setSubmitStatus("error");
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-6"
      >
        {/* Name */}
        <div>
          <label htmlFor="name" className={labelCls}>
            Name
            <Required />
          </label>

          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
            className={inputCls}
            {...register("name", {
              required: "Please enter your name",
              minLength: {
                value: 2,
                message: "Name is too short",
              },
            })}
          />

          {errors.name && (
            <p className={errorCls}>{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelCls}>
            Email
            <Required />
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            className={inputCls}
            {...register("email", {
              required: "Please enter your email",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
          />

          {errors.email && (
            <p className={errorCls}>{errors.email.message}</p>
          )}
        </div>

        {/* Country */}
        <div>
          <label htmlFor="country" className={labelCls}>
            Country <Required />
          </label>
          <div className="relative">
            <select
              id="country"
              autoComplete="country-name"
              aria-invalid={!!errors.country}
              className={`${selectCls} bg-white`}
              {...register("country", {
                required: "Please select a country",
                onChange: () => {
                  resetField("state", { defaultValue: "" });
                  clearErrors("mobile");
                },
              })}
            >
              <option value="">Select a country</option>
              {COUNTRIES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            <Chevron className="text-[#0b2a21]/60" />
          </div>
          {errors.country && <p className={errorCls}>{errors.country.message}</p>}
        </div>

        {/* State — enabled only for India */}
        <div>
          <label htmlFor="state" className={labelCls}>
            State {isIndia && <Required />}
          </label>
          <div className="relative">
            <select
              id="state"
              aria-invalid={!!errors.state}
              className={`${selectCls} bg-white disabled:cursor-not-allowed disabled:opacity-50`}
              {...register("state", {
                disabled: !isIndia,
                validate: (value) =>
                  getValues("country") !== "India" ||
                  STATES.includes(value) || "Please select a state",
              })}
            >
              <option value="">
                {isIndia ? "Select a state" : country ? "Not applicable" : "Select country first"}
              </option>
              {isIndia && STATES.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
            <Chevron className="text-[#0b2a21]/50" />
          </div>
          {errors.state && <p className={errorCls}>{errors.state.message}</p>}
        </div>

        {/* Mobile */}
        <div>
          <label htmlFor="mobile" className={labelCls}>
            Mobile Number
            <Required />
          </label>

          <input
            id="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={isIndia ? "98765 43210" : "+ Country code and number"}
            aria-invalid={!!errors.mobile}
            className={inputCls}
            {...register("mobile", {
              required: "Please enter your mobile number",
              setValueAs: (value: string) =>
                value.replace(/[\s-]/g, ""),
              validate: (value) => {
                if (getValues("country") === "India") {
                  return /^(\+91)?[6-9]\d{9}$/.test(value) ||
                    "Please enter a valid Indian mobile number";
                }
                return /^\+[1-9]\d{6,14}$/.test(value) ||
                  "Enter your international number with country code (e.g. +44)";
              },
            })}
          />

          {errors.mobile && (
            <p className={errorCls}>{errors.mobile.message}</p>
          )}
        </div>

        {/* Product */}
        <div>
          <label htmlFor="product" className={labelCls}>
            Product
            <Required />
          </label>

          <div className="relative">
            <select
              id="product"
              aria-invalid={!!errors.product}
              className={`${selectCls} bg-white`}
              {...register("product", {
                required: "Please select a product",
              })}
            >
              <option value="">Choose a product</option>

              {PRODUCTS.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </select>

            <Chevron className="text-[#0b2a21]/60" />
          </div>

          {errors.product && (
            <p className={errorCls}>{errors.product.message}</p>
          )}
        </div>

        {/* Comments */}
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label
              htmlFor="comments"
              className="text-base text-white"
            >
              Your message
            </label>

            <span
              className="text-[12px] tabular-nums text-[#b9ad8f]"
              aria-live="polite"
            >
              {commentsLength}/{MAX_COMMENTS}
            </span>
          </div>

          <textarea
            id="comments"
            rows={4}
            maxLength={MAX_COMMENTS}
            placeholder="Anything else we should know?"
            className={`${fieldBase} ${glassCls} min-h-24 resize-y py-3`}
            {...register("comments", {
              maxLength: {
                value: MAX_COMMENTS,
                message: `Comments can be up to ${MAX_COMMENTS} characters`,
              },
            })}
          />

          {errors.comments && (
            <p className={errorCls}>{errors.comments.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-13 min-w-32.5 bg-[#d9d0bd] px-8 text-[15px] text-[#0b2a21] transition hover:bg-[#f1ead8] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#f1ead8] disabled:cursor-not-allowed disabled:text-[#0b2a21]/50 disabled:hover:bg-[#d9d0bd]"
          >
            {isSubmitting ? "Sending..." : "Get a Quote"}
          </button>

          {/* Success Message */}
          {submitStatus === "success" && (
            <p
              role="status"
              className="mt-4 text-[13px] text-[#d9d0bd]"
            >
              Thank you! Your enquiry has been submitted successfully.
              We will contact you soon.
            </p>
          )}

          {/* Error Message */}
          {submitStatus === "error" && (
            <p
              role="alert"
              className="mt-4 text-[13px] text-red-400"
            >
              Something went wrong. Please try again later.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
