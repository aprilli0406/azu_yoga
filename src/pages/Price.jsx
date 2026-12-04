import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nProvider";

const HOLIDAY_DISCOUNT = 0.15;
const PUNCHPASS_URL = "https://app.punchpass.com/org/20290/passes";

const matPackages = [
  { nameKey: "introMat", classes: 1, price: 9.98 },
  { nameKey: "matDropIn", classes: 1, price: 33 },
  { nameKey: "mat5", classes: 6, paidClasses: 5, price: 155, holiday: true },
  { nameKey: "mat10", classes: 11, paidClasses: 10, price: 249, holiday: true },
  { nameKey: "mat20", classes: 21, paidClasses: 20, price: 420, holiday: true },
  { nameKey: "mat30", classes: 31, paidClasses: 30, price: 520, holiday: true },
  { nameKey: "mat40", classes: 41, paidClasses: 40, price: 585, holiday: true },
  { nameKey: "trial", classes: "unlimited", price: 37 },
  { nameKey: "monthly", classes: "unlimited", price: 110 },
  { nameKey: "monthlyReduced", classes: "unlimited", price: 90 },
];

const reformerPackages = [
  { nameKey: "introReformer", classes: 1, price: 25 },
  { nameKey: "reformerDropIn", classes: 1, price: 40 },
  { nameKey: "privateReformer", classes: 1, price: 85 },
  { nameKey: "privateReformer5", classes: 5, price: 425, holiday: true },
  { nameKey: "semiPrivateReformer", classes: 1, price: 50, perPerson: true },
  { nameKey: "semiPrivateReformer5", classes: 5, price: 250, perPerson: true, holiday: true },
  { nameKey: "reformer5", classes: 5, price: 190, holiday: true },
  { nameKey: "reformer10", classes: 10, price: 340, holiday: true },
];

export default function Price() {
  const { locale, t } = useI18n();

  const formatCAD = (value) =>
    new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
      style: "currency",
      currency: "CAD",
    }).format(value);

  const renderPackageName = (pkg) => {
    const bonusClasses = typeof pkg.classes === "number" && pkg.paidClasses
      ? pkg.classes - pkg.paidClasses
      : 0;

    if (bonusClasses > 0) {
      return (
        <div>
          <div className="flex flex-wrap items-baseline gap-x-1">
            <span>{pkg.paidClasses}</span>
            <strong className="inline-flex items-baseline gap-1 rounded-md bg-[#ffd36e]/75 px-2 py-1 font-black text-[#7a2946]">
              <span>+{bonusClasses}</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.06em]">
                {t(bonusClasses === 1 ? "pricing.freeClass" : "pricing.freeClasses")}
              </span>
            </strong>
          </div>
          <span className="mt-1 block text-xs font-medium uppercase tracking-[0.08em] text-[#302a22]/55">{t("pricing.matPackageLabel")}</span>
        </div>
      );
    }

    return t(`pricing.packages.${pkg.nameKey}`);
  };

  const renderRows = (packages, showHoliday) =>
    packages.map((pkg, index) => {
      const isUnlimited = typeof pkg.classes !== "number";
      const paidClasses = !isUnlimited ? (pkg.paidClasses ?? pkg.classes) : pkg.classes;
      const costPer = isUnlimited ? "—" : formatCAD(pkg.price / paidClasses);
      const holidayPrice = pkg.price * (1 - HOLIDAY_DISCOUNT);
      const holidayPerClass = isUnlimited ? "—" : formatCAD(holidayPrice / pkg.classes);
      const priceSuffix = pkg.perPerson ? ` ${t("pricing.perPerson")}` : "";

      return (
        <tr key={pkg.nameKey} className={index % 2 === 0 ? "bg-white" : "bg-[#f7f3ef]/65"}>
          <td className="px-4 py-3 font-medium">{renderPackageName(pkg)}</td>
          <td className="px-4 py-3 whitespace-nowrap">{formatCAD(pkg.price)}{priceSuffix}</td>
          <td className="px-4 py-3 whitespace-nowrap">{costPer}{priceSuffix}</td>
          {showHoliday && (
            <>
              <td className="whitespace-nowrap bg-[#f1f6ef] px-4 py-3 font-bold text-[#245443]">
                {pkg.holiday ? <>{formatCAD(holidayPrice)}{priceSuffix}</> : "—"}
              </td>
              <td className="whitespace-nowrap bg-[#f1f6ef] px-4 py-3 font-semibold text-[#245443]">
                {pkg.holiday ? <>{holidayPerClass}{priceSuffix}</> : "—"}
              </td>
            </>
          )}
        </tr>
      );
    });

  const PricingTable = ({ packages, paidColumn, showHoliday = false }) => (
    <div className="w-full overflow-x-auto rounded-2xl border border-[#302a22]/10 bg-white shadow-sm">
      <table className="min-w-full">
        <thead className="bg-[#302a22] text-white">
          <tr>
            <th className="px-4 py-4 text-left text-xs uppercase tracking-[0.12em]">{t("pricing.packageColumn")}</th>
            <th className="px-4 py-4 text-left text-xs uppercase tracking-[0.12em]">{t("pricing.regularPriceColumn")}</th>
            <th className="px-4 py-4 text-left text-xs uppercase tracking-[0.12em]">{t(paidColumn)}</th>
            {showHoliday && (
              <>
                <th className="bg-[#245443] px-4 py-4 text-left text-xs uppercase tracking-[0.12em] text-[#f6d889]">{t("pricing.holidayPriceColumn")}</th>
                <th className="bg-[#245443] px-4 py-4 text-left text-xs uppercase tracking-[0.12em] text-[#f6d889]">{t("pricing.holidayClassColumn")}</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>{renderRows(packages, showHoliday)}</tbody>
      </table>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f7f3ef] px-5 py-14 text-[#302a22] sm:px-6 md:py-20">
      <section className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#173d35] via-[#7d2335] to-[#173d35] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14 lg:px-14">
          <span className="absolute left-6 top-5 animate-pulse text-3xl text-[#f6d889]" aria-hidden="true">✦</span>
          <span className="absolute right-8 top-7 animate-pulse text-2xl text-white/80" aria-hidden="true">❄</span>
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6d889]">{t("pricing.holidayEyebrow")}</p>
              <h1 className="mt-5 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">{t("pricing.holidayTitle")}</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">{t("pricing.holidayIntro")}</p>
            </div>
            <div className="min-w-64 rounded-[1.75rem] border border-[#f6d889]/45 bg-white/10 p-7 text-center shadow-2xl shadow-black/25 backdrop-blur-sm sm:p-8">
              <span className="block text-6xl font-black tracking-[-0.04em] text-[#f6d889]">15%</span>
              <span className="mt-2 block text-sm font-bold uppercase tracking-[0.2em]">{t("pricing.holidayDiscount")}</span>
              <div className="mt-5 rounded-xl border border-[#f6d889]/55 bg-[#173d35]/55 px-4 py-3">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">{t("pricing.holidayCodeLabel")}</span>
                <code className="mt-1 block text-lg font-black tracking-[0.12em] text-[#f6d889]">NEWYEAR2027</code>
              </div>
            </div>
          </div>
          <p className="relative mt-8 border-t border-white/15 pt-5 text-xs leading-5 text-white/65">{t("pricing.holidayFinePrint")}</p>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl">
        <div className="text-center">
          <h1 className="text-3xl font-light uppercase tracking-[0.12em] sm:text-4xl">{t("pricing.matHeading")}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#302a22]/65">{t("pricing.matBonusNote")}</p>
        </div>

        <div className="mt-10">
          <PricingTable packages={matPackages} paidColumn="pricing.paidClassColumn" showHoliday />
        </div>

        <div className="mt-5 rounded-2xl border border-[#302a22]/10 bg-white p-5 sm:p-6">
          <h2 className="font-semibold">{t("pricing.matTermsTitle")}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#302a22]/65 marker:text-[#806657]">
            <li>{t("pricing.matGrip")}</li>
            <li>{t("pricing.matCancellationNotice")}</li>
            <li>{t("pricing.packageTerms")}</li>
            <li>{t("pricing.eligibility")}</li>
            <li>
              <strong className="text-[#302a22]">{t("pricing.cancellationPolicy")}</strong>
              <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-[#806657]">
                <li>{t("pricing.monthlyCancellation")}</li>
                <li>{t("pricing.packageCancellation")}</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-light uppercase tracking-[0.12em] sm:text-4xl">{t("pricing.reformerHeading")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#302a22]/65">{t("pricing.reformerPromoNote")}</p>
        </div>

        <div className="mt-10">
          <PricingTable packages={reformerPackages} paidColumn="pricing.classPriceColumn" showHoliday />
        </div>

        <div className="mt-5 rounded-2xl border border-[#302a22]/10 bg-white p-5 sm:p-6">
          <h2 className="font-semibold">{t("pricing.reformerTermsTitle")}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#302a22]/65 marker:text-[#806657]">
            <li>{t("pricing.reformerDuration")}</li>
            <li>{t("pricing.reformerSocks")}</li>
            <li>{t("pricing.reformerCancellationNotice")}</li>
            <li>{t("pricing.packageTerms")}</li>
            <li>
              <strong className="text-[#302a22]">{t("pricing.cancellationPolicy")}</strong>
              <ul className="mt-2 list-disc pl-5 marker:text-[#806657]">
                <li>{t("pricing.packageCancellation")}</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center">
        <p className="mb-4 text-center text-sm font-semibold text-[#7a2946] sm:text-base">
          {t("pricing.promoReminder")} {" "}
          <code className="rounded-md bg-[#f3e6de] px-2 py-1 font-black tracking-[0.08em] text-[#6f4f43]">
            NEWYEAR2027
          </code>
        </p>
        <a
          href={PUNCHPASS_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#302a22] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#4a4136]"
        >
          {t("pricing.buyPackages")}
        </a>
        <div className="mt-6 text-center text-[#302a22]/70">
          <p className="font-medium">🎁 {t("pricing.giftCards")}</p>
          <p className="mt-2 text-sm">
            {t("pricing.giftCardsRequestPrefix")} {" "}
            <Link
              to="/contact"
              className="font-semibold text-[#7a2946] underline decoration-[#d9a067] decoration-2 underline-offset-4 transition hover:text-[#a23f63]"
            >
              {t("pricing.giftCardsContactLink")}
            </Link>
            {t("pricing.giftCardsRequestSuffix")}
          </p>
        </div>
      </div>
    </main>
  );
}
