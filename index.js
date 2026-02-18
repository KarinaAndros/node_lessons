//использование модуля fs
const fs = require('fs').promises;

//функция для создания файла
async function createFile() {
  try {
    await fs.writeFile("note.txt", "meow");
    let content = await fs.readFile("note.txt", "utf8")
    console.log(content)
  } catch (err) {
    console.error(err)
  }
}

//вызов функций
createFile()
