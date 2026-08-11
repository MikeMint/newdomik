# Smart New Domik

Кастомный дашборд для Home Assistant в стиле Domik.

## Что внутри

- 🏠 **Hero-секция** с приветствием, температурами и сценами (Ухожу / Я дома / Ночь / Гости)
- 🔒 **Безопасность** — протечка, дым, газ, дверь
- 💡 **Устройства** — выключатели света, автомат Tongou
- 🔥 **Котёл SmartTherm** — OpenTherm, горелка, модуляция, PID-регулятор
- 📷 **Камеры** — Hikvision, Reolink, ИК котельная
- ☀️ **Система** — солнце, рассвет/закат
- 🌤️ **Погода** — Open-Meteo API (Обнинск)

## Технологии

- Чистый HTML + CSS + Vanilla JS (без фреймворков)
- Home Assistant REST API + WebSocket для real-time обновлений
- Font Awesome иконки + Google Fonts (Manrope/Inter)
- Авторизация через localStorage (логин/пароль)

## Установка

1. Скопируй `dashboard/ha-dash.html` в `/config/www/` твоего Home Assistant
2. Открой `http://your-ha:8123/local/ha-dash.html`
3. Логин: `NewDomik`, Пароль: `SmartDomik`

## Устройства

| Устройство | Entity ID | Тип |
|---|---|---|
| Выключатель верхний | `switch.0xa4c13882b2079b75_left` | Zigbee 2-gang |
| Выключатель нижний | `switch.0xa4c13882b2079b75_right` | Zigbee 2-gang |
| Автомат Tongou | `switch.0x781c9dfffe2207d7` | Zigbee 63A |
| SmartTherm котёл | `climate.smarttherm_kotel` | OpenTherm |
| SmartTherm горелка | `binary_sensor.smarttherm_gorelka` | MQTT |
| SmartTherm модуляция | `sensor.smarttherm_moduliatsiia` | MQTT |

## Лицензия

MIT
