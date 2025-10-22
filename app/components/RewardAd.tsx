import React from 'react';
import { AdRequestConfiguration, AdTheme, Gender, Location, RewardedAdLoader } from 'yandex-mobile-ads';

const  RewardAd = async () =>  {
  let loader = await RewardedAdLoader.create()
      .catch((error) => {
          // Handle error gracefully
          return;
      });
  if (!loader) {
      return;
  }

  let adRequestConfiguration = new AdRequestConfiguration({
    adUnitId: 'demo-rewarded-yandex',
    age: '20',
    contextQuery: 'context-query',
    contextTags: ['context-tag'],
    gender: Gender.Male,
    location: new Location(55.734202, 37.588063),
    adTheme: AdTheme.Light,
    parameters: new Map<string, string>([['param1', 'value1'], ['param2', 'value2']])
  });

  let ad = await loader.loadAd(adRequestConfiguration)
    .then((ad) => {
        // Ad loaded successfully
        return ad;
    })
    .catch((error) => {
        // Handle error
        return;
    });

  const showAd = async (ad: RewardedAd | undefined, setButtonLabel: any, setIsButtonDisabled: any, setLogs: any) => {
    if (ad) {
      ad.onAdShown = () => {
          console.log('Did show');
      };
      ad.onAdFailedToShow = (error) => {
          console.log(`Did fail to show with error: ${JSON.stringify(error)}`);
      };
      ad.onAdClicked = () => {
          console.log('Did click');
      };
      ad.onAdDismissed = () => {
          console.log('Did dismiss');
      };
      ad.onAdImpression = (impressionData) => {
          console.log(`Did track impression: ${JSON.stringify(impressionData)}`);
      };
      ad.onRewarded = (reward) => {
          console.log(`Did reward: ${JSON.stringify(reward)}`);
      }
      ad.show();
    }
  }
}

export default RewardAdn;
