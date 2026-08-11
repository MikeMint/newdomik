# Сервисы умного дома

## Структура

```
services/
├── homeassistant/          # Home Assistant
│   ├── configuration.yaml  # Основная конфигурация HA
│   ├── automations.yaml    # Автоматизации
│   └── scenes.yaml         # Сцены
├── zigbee2mqtt/           # Zigbee2MQTT
│   └── configuration.yaml # Конфиг Zigbee устройств
└── mosquitto/             # Mosquitto MQTT брокер
    └── mosquitto.conf     # Конфигурация брокера
```

## Сервисы

### Home Assistant (порт 8123)
Главный контроллер умного дома. Управляет всеми устройствами и автоматизациями.

**Путь на сервере:** `/home/homeassistant/config/`

**Основные возможности:**
- Интеграция с Zigbee устройствами через Z2M
- MQTT интеграция для SmartTherm
- Кастомный дашборд `ha-dash.html`
- Автоматизации и сцены

### Zigbee2MQTT
Бридж для Zigbee устройств. Координатор подключен к RPi3.

**Путь на сервере:** `/opt/zigbee2mqtt/data/configuration.yaml`

**Устройства:**
- 2-канальный выключатель (`0xa4c13882b2079b75`)
  - `switch.0xa4c13882b2079b75_left` - Ванная
  - `switch.0xa4c13882b2079b75_right` - Не используется
- Автомат Tongou 63A (`0x781c9dfffe2207d7`)
  - `switch.0x781c9dfffe2207d7` - Основной автомат
  - `sensor.0x781c9dfffe2207d7_voltage` - Напряжение
  - `sensor.0x781c9dfffe2207d7_current` - Ток
  - `sensor.0x781c9dfffe2207d7_power` - Мощность
  - `sensor.0x781c9dfffe2207d7_energy` - Энергия

**Координатор:** EZSP v12 на ttyUSB0

### Mosquitto
MQTT брокер для обмена сообщениями между устройствами.

**Путь на сервере:** `/etc/mosquitto/mosquitto.conf`

**Используется для:**
- Коммуникация SmartTherm контроллера
- Связь Zigbee устройств (через Z2M)

## Как работать с сервисами

### Подключение к серверу
```bash
# Через SSH туннель
ssh -p 2223 root@213.21.222.43
```

### Управление сервисами
```bash
# Home Assistant
systemctl status home-assistant
systemctl restart home-assistant

# Zigbee2MQTT
systemctl status zigbee2mqtt
systemctl restart zigbee2mqtt

# Mosquitto
systemctl status mosquitto
systemctl restart mosquitto
```

### Логи
```bash
# HA логи
tail -f /home/homeassistant/config/home-assistant.log

# Z2M логи
journalctl -u zigbee2mqtt -f

# Mosquitto логи
journalctl -u mosquitto -f
```

### Обновление конфигурации

После изменения конфигов:
1. Отредактируй файл в `services/`
2. Скопируй на сервер:
   ```bash
   scp services/homeassistant/configuration.yaml root@213.21.222.43:/home/homeassistant/config/
   ```
3. Перезапусти сервис:
   ```bash
   systemctl restart home-assistant
   ```

### Дашборд

**Файл:** `dashboard/ha-dash.html`  
**URL:** `http://192.168.0.227:8123/local/ha-dash.html`  
**Доступ:** `http://213.21.222.43:8124/local/ha-dash.html`  
**Логин:** `NewDomik` / **Пароль:** `SmartDomik`

## Архитектура

```
[SmartTherm Controller] ──→ [Mosquitto MQTT]
                                    ↓
[Zigbee Devices] ──→ [Zigbee2MQTT] ──→ [Home Assistant] ──→ [Dashboard]
                                    ↓
                              [MQTT Integration]
```

## Полезные команды

```bash
# Проверить состояние всех сервисов
systemctl status home-assistant zigbee2mqtt mosquitto

# Перезапустить все сервисы
systemctl restart home-assistant zigbee2mqtt mosquitto

# Проверить MQTT сообщения
mosquitto_sub -v -t '#' | head -50

# Проверить Zigbee устройства в Z2M
curl -s http://localhost:8080/api/devices | jq '.[] | {friendly_name, ieee_address}'

# Проверить HA entities
curl -s -H "Authorization: Bearer TOKEN" http://localhost:8123/api/states | jq '.[] | .entity_id' | sort
```

## Сеть

- **RPi3 IP:** 192.168.0.227
- **HA порт:** 8123
- **Z2M UI порт:** 8080
- **Mosquitto порт:** 1883
- **Внешний доступ:** 213.21.222.43:8124

## Резервное копирование

Все конфиги хранятся в этом репозитории. Для полного бэкапа:

```bash
# Бэкап всей конфигурации HA
tar -czf ha-backup-$(date +%Y%m%d).tar.gz /home/homeassistant/config/

# Бэкап базы данных
cp /home/homeassistant/config/home-assistant_v2.db ~/backups/

# Бэкап Z2M базы
cp /opt/zigbee2mqtt/data/database.db ~/backups/
```
