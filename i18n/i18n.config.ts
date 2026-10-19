export default defineI18nConfig(() => ({
  datetimeFormats: {
    en: {
      date: {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'America/Fortaleza',
      },
      time: {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'America/Fortaleza',
      },
    },
    'pt-br': {
      date: {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'America/Fortaleza',
      },
      time: {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'America/Fortaleza',
      },
    },
  },
}))
