//использование модуля fs
const fs = require('fs').promises;

//функция для проверки аргументов скрипта
async function checkArguments() {
  try{
    if(process.argv.length < 4){
      console.error("Переданно недостаточное количество аргументов");
      process.exit(1);
    }
    let name = process.argv[2]
    let action = process.argv[3]
    let text = new Date().toLocaleString() + '| Пользователь: ' + name + '| Действие: ' + action + '\n'
    await fs.appendFile("access.log", text)
    if(action === 'login'){
      console.log("Добро пожаловать, " + name + "!")
    }else if(action === 'logout'){
      console.log("До свидания!")
    }else{
      console.log("Введенно другое действие")
    }
  }catch(error){
    console.error(error)
  }
}

//вызов функций
checkArguments()
