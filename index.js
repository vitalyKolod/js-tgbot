const TelegramApi = require('node-telegram-bot-api')

const token = '8343701202:AAEWv9j2blDiTPfPiO4z52sPCqmsy2u1Zg8'
const bot = new TelegramApi(token, { polling: true })

const start = () => {
	bot.setMyCommands([{ command: '/start', description: 'Запуск бота' }])

	bot.on('message', async msg => {
		const text = msg.text
		const chatId = msg.chat.id

		if (text === '/start') {
			await bot.sendMessage(
				chatId,
				`Привет, ${msg.from.first_name}! Добро пожаловать в мой телеграм бот!`,
				{
					reply_markup: {
						keyboard: [
							['ℹ️ Инфо', '📂 Проекты'],
							['💻 Скиллы', '🛒 Заказать'],
							['😂 Шутка'],
						],
						resize_keyboard: true, // чтоб клавиатура была компактной
						one_time_keyboard: false,
					},
				}
			)
			return bot.sendSticker(
				chatId,
				'https://tlgrm.ru/_/stickers/b0d/85f/b0d85fbf-de1b-4aaf-836c-1cddaa16e002/1.webp'
			)
		}

		if (text === 'ℹ️ Инфо') {
			return bot.sendMessage(
				chatId,
				'Я Виталий. Занимаюсь разработкой сайтов, ботов и приложений.\n\nМой GitHub: https://github.com/vitalyKolod\nГруппа: @yourgroup'
			)
		}

		if (text === '📂 Проекты') {
			return bot.sendMessage(
				chatId,
				'📌 Мои проекты:\n1. Сайт-магазин на React\n2. Телеграм-бот для заказов\n3. Мини-App\n(добавь ссылки сюда)'
			)
		}

		if (text === '💻 Скиллы') {
			return bot.sendMessage(
				chatId,
				'⚡ Мой стэк: JavaScript (Node.js, React), MongoDB, SQL, C#, HTML, CSS'
			)
		}

		if (text === '🛒 Заказать') {
			return bot.sendMessage(
				chatId,
				'Чтобы заказать сайт/бота, пиши сюда: @yourusername'
			)
		}

		if (text === '😂 Шутка') {
			const jokes = [
				'Почему программисты путают Хэллоуин и Рождество? Потому что Oct 31 == Dec 25 🎃🎄',
				'Есть 10 типов людей: те, кто понимает двоичный код, и те, кто не понимает 🤓',
				'Программист пошёл в магазин за хлебом. Жена сказала: "Купи хлеб, а если будут яйца — возьми десяток". Он купил 10 хлебов 🥖😂',
			]
			const randomJoke = jokes[Math.floor(Math.random() * jokes.length)]
			return bot.sendMessage(chatId, randomJoke)
		}

		return bot.sendMessage(chatId, 'Не понял 😅 Нажми кнопку ниже 👇')
	})
}

start()
