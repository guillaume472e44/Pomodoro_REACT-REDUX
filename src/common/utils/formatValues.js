export default function formatValues(chrono, actualSession) {
  const time = {
    minute:
      Math.trunc(chrono.timer / 60) < 10
        ? `0${Math.trunc(chrono.timer / 60)}`
        : Math.trunc(chrono.timer / 60),
    seconde:
      chrono.timer % 60 < 10 ? `0${chrono.timer % 60}` : chrono.timer % 60,
    percent: (
      100 -
      (chrono.timer / (chrono[actualSession] * 60)) * 100
    ).toFixed(2),
  };

  return time;
}
