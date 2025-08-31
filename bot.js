const mineflayer = require('mineflayer')

function createBot() {
  const bot = mineflayer.createBot({
    host: "your-aternos-server.aternos.me", // change this to your Aternos IP
    port: 25565,
    username: "AFK_Bot" // change this to a free username
  })

  bot.on('spawn', () => {
    console.log("✅ Bot joined the server!")
  })

  bot.on('end', () => {
    console.log("❌ Bot disconnected, reconnecting...")
    setTimeout(createBot, 5000)
  })

  function antiAFK() {
    if (!bot.entity) return
    bot.setControlState('jump', true)
    setTimeout(() => bot.setControlState('jump', false), 500)
  }
  setInterval(antiAFK, 30000)
}

createBot()
