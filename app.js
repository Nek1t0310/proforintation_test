// =========================================================================
// PLACEHOLDER ДЛЯ JSON-ОБ'ЄКТУ (вставте сюди ваш згенерований JSON)
// =========================================================================
const QUIZ_DATA = {
  "entry_point": "Q1",
  "specialties": {
    "F2": {
      "full_name": "F2 Інженерія програмного забезпечення",
      "description": "Створення вебсайтів, мобільних додатків, ігор та складних програмних систем із нуля.",
      "superpowers": "Здатність перетворювати ідеї на робочий код, автоматизувати бізнес-процеси та будувати кар’єру в глобальних ІТ-компаніях."
    },
    "D1": {
      "full_name": "D1 Облік і оподаткування",
      "description": "Мистецтво фінансового контролю, аудиту, балансів, аналізу витрат і податкової звітності компанії.",
      "superpowers": "Бачити бізнес «наскрізь» через цифри, оптимізувати податки та рятувати компанії від фінансових помилок."
    },
    "D2": {
      "full_name": "D2 Фінанси, банківська справа, страхування та фондовий ринок",
      "description": "Управління грошовими потоками, інвестиціями, банківськими продуктами, кредитуванням та страхуванням.",
      "superpowers": "Примножувати капітал, оцінювати фінансові ризики та керувати інвестиційними портфелями."
    },
    "D3": {
      "full_name": "D3 Менеджмент",
      "description": "Організація роботи команд, планування проєктів, ухвалення управлінських рішень та розвиток бізнесу.",
      "superpowers": "Перетворювати хаос на чіткі бізнес-процеси, мотивувати людей і вести проєкти до прибутку."
    },
    "D6": {
      "full_name": "D6 Секретарська та офісна справа",
      "description": "Адміністрування сучасного офісу, ділове листування, документообіг та організаційна підтримка керівництва.",
      "superpowers": "Тримати під контролем інформаційні потоки компанії, організовувати ділові зустрічі та бути «правою рукою» топменеджера."
    },
    "K9": {
      "full_name": "K9 Правоохоронна діяльність",
      "description": "Захист прав і свобод громадян, підтримання правопорядку, криміналістика та знання законів.",
      "superpowers": "Відстоювати справедливість, розслідувати правопорушення та професійно діяти у критичних правових ситуаціях."
    },
    "C7": {
      "full_name": "C7 Журналістика",
      "description": "Створення новин, репортажів, відеоконтенту, робота в медіа, SMM та фактчекінг.",
      "superpowers": "Впливати на громадську думку, знаходити ексклюзивні історії, розпізнавати фейки та тримати увагу аудиторії."
    },
    "J3": {
      "full_name": "J3 Туризм і рекреація",
      "description": "Організація подорожей, розробка туристичних маршрутів, готельно-ресторанний та рекреаційний сервіс.",
      "superpowers": "Перетворювати мрії людей про ідеальний відпочинок на реальні маршрути та розвивати індустрію гостинності."
    },
    "A2_A3": {
      "full_name": "A2 / A3 Дошкільна та початкова освіта",
      "description": "Розвиток, виховання та навчання дітей дошкільного й молодшого шкільного віку за сучасними методиками Нової української школи.",
      "superpowers": "Розкривати таланти дітей через гру та творчість, бути першим наставником і закладати фундамент їхньої особистості."
    },
    "A7": {
      "full_name": "A7 Фізична культура і спорт",
      "description": "Спортивні тренування, фізична реабілітація, організація змагань та популяризація здорового способу життя.",
      "superpowers": "Виховувати чемпіонів, допомагати людям підтримувати ідеальну форму та перемагати у змаганнях."
    },
    "I10": {
      "full_name": "I10 Соціальна робота, соціальна педагогіка, соціальна адвокація",
      "description": "Психологічна, соціальна та правова підтримка людей у складних життєвих обставинах, волонтерські та громадські проєкти.",
      "superpowers": "Бути опорою для тих, хто потребує допомоги, захищати інтереси вразливих груп і змінювати суспільство на краще."
    }
  },
  "questions": {
    "Q1": {
      "text": "Що тебе більше заряджає під час командного проєкту чи активного дня?",
      "options": [
        {
          "id": "A",
          "label": "Спілкування з людьми, рух, події, створення історій або допомога іншим",
          "transition": { "type": "question", "target": "Q2A" }
        },
        {
          "id": "B",
          "label": "Порядок, аналіз, технології, планування бюджету або чіткі правила",
          "transition": { "type": "question", "target": "Q2B" }
        }
      ]
    },
    "Q2A": {
      "text": "Де ти почуваєшся більш природно?",
      "options": [
        {
          "id": "A1",
          "label": "У постійному русі, поїздках, на тренуваннях або в центрі подій",
          "transition": { "type": "question", "target": "Q3A1" }
        },
        {
          "id": "A2",
          "label": "У близькому спілкуванні, навчанні, підтримці людей та розв'язанні життєвих ситуацій",
          "transition": { "type": "question", "target": "Q3A2" }
        }
      ]
    },
    "Q3A1": {
      "text": "Що тобі ближче під час великого заходу чи подорожі?",
      "options": [
        {
          "id": "1",
          "label": "Бути безпосередньо в дії — тренуватися, організовувати маршрути чи вести групу",
          "transition": { "type": "question", "target": "Q4A1" }
        },
        {
          "id": "2",
          "label": "Знімати репортаж, брати інтерв'ю та розповідати про це світу",
          "transition": { "type": "specialty", "target": "C7" }
        }
      ]
    },
    "Q4A1": {
      "text": "Який формат активності ти обереш на вихідні?",
      "options": [
        {
          "id": "1",
          "label": "Спортивні змагання, тренування, робота над витривалістю та фізичною формою",
          "transition": { "type": "specialty", "target": "A7" }
        },
        {
          "id": "2",
          "label": "Нові міста, екскурсії, організація відпочинку та туристичних маршрутів",
          "transition": { "type": "specialty", "target": "J3" }
        }
      ]
    },
    "Q3A2": {
      "text": "Кому ти найперше хочеш допомагати розвиватися та долати труднощі?",
      "options": [
        {
          "id": "1",
          "label": "Дітям — навчати їх першим крокам у знаннях, грі та пізнанні світу",
          "transition": { "type": "specialty", "target": "A2_A3" }
        },
        {
          "id": "2",
          "label": "Людям різного віку, які опинилися у складних життєвих обставинах і потребують підтримки та захисту прав",
          "transition": { "type": "specialty", "target": "I10" }
        }
      ]
    },
    "Q2B": {
      "text": "З чим тобі цікавіше працювати?",
      "options": [
        {
          "id": "B1",
          "label": "Із кодом, цифровими продуктами або чіткими законами та безпекою",
          "transition": { "type": "question", "target": "Q3B1" }
        },
        {
          "id": "B2",
          "label": "Із фінансами, документами, бізнес-процесами та керуванням проєктами",
          "transition": { "type": "question", "target": "Q3B2" }
        }
      ]
    },
    "Q3B1": {
      "text": "Яка задача здається тобі крутішою?",
      "options": [
        {
          "id": "1",
          "label": "Написати програму, додаток або автоматизувати складний процес за допомогою коду",
          "transition": { "type": "specialty", "target": "F2" }
        },
        {
          "id": "2",
          "label": "Стежити за дотриманням закону, захищати правопорядок і діяти у відповідальних ситуаціях",
          "transition": { "type": "specialty", "target": "K9" }
        }
      ]
    },
    "Q3B2": {
      "text": "Яка роль в офісі чи компанії тобі найбільше пасує?",
      "options": [
        {
          "id": "1",
          "label": "Керувати командою, ухвалювати рішення або тримати під контролем усю роботу офісу",
          "transition": { "type": "question", "target": "Q4B1" }
        },
        {
          "id": "2",
          "label": "Працювати з грошима, розрахунками, інвестиціями чи податками",
          "transition": { "type": "question", "target": "Q4B2" }
        }
      ]
    },
    "Q4B1": {
      "text": "Що тобі дається легше?",
      "options": [
        {
          "id": "1",
          "label": "Ставити цілі для команди, мотивувати людей і розвивати бізнес-проєкт",
          "transition": { "type": "specialty", "target": "D3" }
        },
        {
          "id": "2",
          "label": "Ідеально організовувати графік, ділове листування, документообіг і комунікацію керівництва",
          "transition": { "type": "specialty", "target": "D6" }
        }
      ]
    },
    "Q4B2": {
      "text": "Що у світі грошей приваблює більше?",
      "options": [
        {
          "id": "1",
          "label": "Точність у кожній цифрі, аудит, баланси та податкова звітність",
          "transition": { "type": "specialty", "target": "D1" }
        },
        {
          "id": "2",
          "label": "Банківська сфера, управління капіталом, страхування та інвестиційні ринки",
          "transition": { "type": "specialty", "target": "D2" }
        }
      ]
    }
  }
};


// =========================================================================
// ЛОГІКА ДОДАТКУ
// =========================================================================
class CareerQuizApp {
  constructor(data, containerSelector) {
    this.data = data;
    this.container = document.querySelector(containerSelector);
    this.state = {
      screen: 'welcome', // 'welcome' | 'question' | 'specialty' | 'gameover'
      currentId: null,
      step: 0
    };

    this.init();
  }

  init() {
    this.container.addEventListener('click', (event) => {
      const actionBtn = event.target.closest('[data-action]');
      const optionBtn = event.target.closest('[data-option-index]');

      if (actionBtn) {
        const action = actionBtn.dataset.action;
        if (action === 'start' || action === 'restart') {
          this.startQuiz();
        } else if (action === 'gameover') {
          this.showGameOver();
        }
      }

      if (optionBtn) {
        const optionIndex = Number(optionBtn.dataset.optionIndex);
        this.handleOptionSelect(optionIndex);
      }
    });

    this.render();
  }

  startQuiz() {
    this.state = {
      screen: 'question',
      currentId: this.data.entry_point,
      step: 1
    };
    this.render();
  }

  showGameOver() {
    this.state = {
      screen: 'gameover',
      currentId: null,
      step: this.state.step
    };
    this.render();
  }

  handleOptionSelect(optionIndex) {
    const currentQuestion = this.data.questions[this.state.currentId];
    if (!currentQuestion || !currentQuestion.options) return;

    const selectedOption = currentQuestion.options[optionIndex];
    if (!selectedOption || !selectedOption.transition) return;

    const { type, target } = selectedOption.transition;

    this.state = {
      screen: type, // 'question' або 'specialty'
      currentId: target,
      step: type === 'question' ? this.state.step + 1 : this.state.step
    };

    this.render();
  }

  getTemplateClone(templateId) {
    const template = document.getElementById(templateId);
    return template.content.cloneNode(true);
  }

  render() {
    this.container.innerHTML = '';
    let fragment;

    switch (this.state.screen) {
      case 'welcome':
        fragment = this.getTemplateClone('tpl-welcome');
        break;

      case 'question': {
        const question = this.data.questions[this.state.currentId];
        fragment = this.getTemplateClone('tpl-question');
        
        fragment.querySelector('[data-field="step-label"]').textContent = `Крок ${this.state.step}`;
        fragment.querySelector('[data-field="question-text"]').textContent = question.text;

        const optionsContainer = fragment.querySelector('[data-field="options-container"]');
        question.options.forEach((option, index) => {
          const btnFragment = this.getTemplateClone('tpl-option-btn');
          const btnElement = btnFragment.querySelector('button');
          
          btnElement.dataset.optionIndex = index;
          btnFragment.querySelector('[data-field="option-badge"]').textContent = `${option.id}.`;
          btnFragment.querySelector('[data-field="option-label"]').textContent = option.label;
          
          optionsContainer.appendChild(btnFragment);
        });
        break;
      }

      case 'specialty': {
        const specialty = this.data.specialties[this.state.currentId];
        fragment = this.getTemplateClone('tpl-specialty');
        
        fragment.querySelector('[data-field="specialty-name"]').textContent = specialty.full_name;
        fragment.querySelector('[data-field="specialty-description"]').textContent = specialty.description;
        fragment.querySelector('[data-field="specialty-superpowers"]').textContent = specialty.superpowers;
        break;
      }

      case 'gameover':
      default:
        fragment = this.getTemplateClone('tpl-gameover');
        break;
    }

    this.container.appendChild(fragment);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CareerQuizApp(QUIZ_DATA, '#app-container');
});
