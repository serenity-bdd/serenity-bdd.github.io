import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './Sponsors.module.css';

// Lapsed sponsorships, kept for reference (re-enable under the right tier if renewed):
// {
//   title: 'BrowserStack',
//   logo: 'img/sponsors/browserstack.png',
//   link: 'https://www.browserstack.com/automate?utm_source=serenity&utm_medium=partnered',
//   description: 'Give your users a seamless experience by testing on 3000+ real devices and browsers. Don\'t compromise with emulators and simulators.'
// },
// {
//   title: 'LambdaTest',
//   logo: 'img/sponsors/lambda-test.png',
//   link: 'https://www.lambdatest.com?utm_source=serenity_bdd&utm_medium=website',
//   description: 'Perform Automated and Live Interactive Cross Browser Testing on 3000+ Real Browsers and Operating Systems Online.'
// },

// Sponsors by tier. A tier with no entries is not shown.
// Logo tiers: title, logo (path under static/), link, description (optional).
// Name tiers (backers, supporters): name, link (optional).
const SPONSORS = {
  platinum: [
    {
      title: 'Serenity Dojo',
      logo: 'img/sponsors/serenity-dojo.png',
      link: 'https://www.serenity-dojo.com/',
      description: 'Start Learning Real-World Test Automation Today with a proven programme that will set you apart from your peers.'
    },
  ],
  gold: [],
  silver: [],
  bronze: [],
  backers: [],
  supporters: [],
};

const LOGO_TIERS = [
  {key: 'platinum', title: 'Platinum Sponsors', col: 'col--4', size: 'sponsorsPlatinum'},
  {key: 'gold', title: 'Gold Sponsors', col: 'col--3', size: 'sponsorsGold'},
  {key: 'silver', title: 'Silver Sponsors', col: 'col--2', size: 'sponsorsSilver'},
  {key: 'bronze', title: 'Bronze Sponsors', col: 'col--2', size: 'sponsorsBronze'},
];

const NAME_TIERS = [
  {key: 'backers', title: 'Backers'},
  {key: 'supporters', title: 'Supporters'},
];

function LogoSponsor({logo, title, link, description, col, size}) {
  return (
    <div className={clsx('col', col, styles.sponsorLogo, styles[size])}>
      <a href={link}><img src={logo} title={title} alt={title}/></a>
      {description && <p>{description}</p>}
    </div>
  );
}

function LogoTier({tier, sponsors}) {
  return (
    <div className={styles.tier}>
      <h2 className={styles.sponsorsTitle}>{tier.title}</h2>
      <div className={clsx('row', styles.tierRow)}>
        {sponsors.map((sponsor, idx) => (
          <LogoSponsor key={idx} col={tier.col} size={tier.size} {...sponsor} />
        ))}
      </div>
    </div>
  );
}

function NameTier({title, sponsors}) {
  return (
    <div className={styles.tier}>
      <h3 className={styles.nameTierTitle}>{title}</h3>
      <ul className={styles.nameList}>
        {sponsors.map((sponsor, idx) => (
          <li key={idx}>
            {sponsor.link ? <a href={sponsor.link}>{sponsor.name}</a> : sponsor.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Sponsors() {
  return (
    <section className={styles.features}>
      <div className="container">
        {LOGO_TIERS.filter(t => SPONSORS[t.key].length > 0).map(t => (
          <LogoTier key={t.key} tier={t} sponsors={SPONSORS[t.key]} />
        ))}
        {NAME_TIERS.filter(t => SPONSORS[t.key].length > 0).map(t => (
          <NameTier key={t.key} title={t.title} sponsors={SPONSORS[t.key]} />
        ))}
        <div className={styles.sponsorsCta}>
          <p>
            Serenity BDD is free and open source. Help keep it healthy by sponsoring the project or getting enterprise support.
          </p>
          <Link className="button button--primary button--lg" to="/sponsorship">
            Support &amp; Sponsorship
          </Link>
        </div>
      </div>
    </section>
  );
}
