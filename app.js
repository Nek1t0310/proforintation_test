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
            "description": "Мистецтво фінансового контролю, аудиту, аналізу витрат і податкового планування компанії.",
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
            "full_name": "J3 Туризм та рекреація",
            "description": "Організація подорожей, розробка туристичних маршрутів, готельно-ресторанний та рекреаційний сервіс.",
            "superpowers": "Перетворювати мрії людей про ідеальний відпочинок на реальні маршрути та розвивати індустрію гостинності."
        },
        "A2": {
            "full_name": "A2 Дошкільна освіта",
            "description": "Розвиток, виховання та підготовка до школи дітей раннього та дошкільного віку за сучасними методиками.",
            "superpowers": "Розкривати таланти малюків через гру, знаходити підхід до кожної дитини та закладати фундамент її особистості."
        },
        "A3": {
            "full_name": "A3 Початкова освіта",
            "description": "Навчання учнів 1–4 класів основам наук, критичному мисленню та командній роботі в Новій українській школі.",
            "superpowers": "Бути першим наставником, який закохує дітей у навчання та допомагає їм повірити у власні сили."
        },
        "A7": {
            "full_name": "A7 Фізична культура і спорт",
            "description": "Спортивні тренування, фізична реабілітація, організація змагань та популяризація здорового способу життя.",
            "superpowers": "Виховувати чемпіонів, допомагати людям підтримувати ідеальну форму та перемагати у змаганнях."
        },
        "I10": {
            "full_name": "I10 Соціальна робота та консультування",
            "description": "Психологічна, соціальна та правова підтримка людей у складних життєвих обставинах, волонтерські та громадські проєкти.",
            "superpowers": "Бути опорою для тих, хто потребує допомоги, захищати інтереси вразливих груп і змінювати суспільство на краще."
        }
    },
    "questions": {
        "Q1": {
            "text": "Тобі подобається розбиратися, як працюють комп’ютерні програми, сайти чи ігри «зсередини», і ти готовий(а) годинами шукати помилку в логіці чи коді?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "F2"
                },
                "no": {
                    "type": "question",
                    "target": "Q2"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q17"
                }
            }
        },
        "Q2": {
            "text": "Ти легко знаходиш спільну мову з людьми та відчуваєш внутрішню потребу допомагати іншим, навчати або тренувати?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q5"
                },
                "no": {
                    "type": "question",
                    "target": "Q3"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q20"
                }
            }
        },
        "Q3": {
            "text": "Тобі цікаво, як заробляють гроші, будують компанії, керують бюджетом та організовують роботу команди?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q9"
                },
                "no": {
                    "type": "question",
                    "target": "Q4"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q19"
                }
            }
        },
        "Q4": {
            "text": "Тебе приваблюють суспільні події, захист справедливості, створення контенту або організація подорожей та подій?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q13"
                },
                "no": {
                    "type": "question",
                    "target": "Q16"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q16"
                }
            }
        },
        "Q5": {
            "text": "Спорт, рух та фізична активність — це невід’ємна частина твого життя, і ти хочеш тренувати інших?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "A7"
                },
                "no": {
                    "type": "question",
                    "target": "Q6"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q6"
                }
            }
        },
        "Q6": {
            "text": "Тобі більше до душі робота з дітьми (навчати, гратися, пояснювати нове), ніж вирішення дорослих соціальних чи психологічних проблем?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q7"
                },
                "no": {
                    "type": "question",
                    "target": "Q8"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q18"
                }
            }
        },
        "Q7": {
            "text": "Тобі цікавіше працювати з найменшими (дошкільнятами через гру та творчість), ніж проводити уроки для школярів 1–4 класів?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "A2"
                },
                "no": {
                    "type": "specialty",
                    "target": "A3"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q8": {
            "text": "Ти готовий(а) підтримувати людей у складних життєвих ситуаціях, консультувати їх та захищати їхні права у громаді?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "I10"
                },
                "no": {
                    "type": "default",
                    "target": "Invite"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q9": {
            "text": "Тобі подобається брати відповідальність за команду, розподіляти завдання та бути лідером у групових проєктах?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "D3"
                },
                "no": {
                    "type": "question",
                    "target": "Q10"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q10"
                }
            }
        },
        "Q10": {
            "text": "Ти любиш точність, порядок у паперах, таблицях та документах більше, ніж ризиковані фінансові операції чи інвестиції?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q11"
                },
                "no": {
                    "type": "question",
                    "target": "Q12"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q12"
                }
            }
        },
        "Q11": {
            "text": "Тобі цікавіше рахувати фінанси компанії, вести облік доходів і податків, ніж займатися організацією офісу та діловим листуванням?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "D1"
                },
                "no": {
                    "type": "specialty",
                    "target": "D6"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q12": {
            "text": "Тебе захоплює світ банків, інвестицій, страхування та управління великими грошовими потоками?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "D2"
                },
                "no": {
                    "type": "default",
                    "target": "Invite"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q13": {
            "text": "Ти маєш загострене почуття справедливості, хочеш знати закони та готовий(а) стояти на варті правопорядку?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "K9"
                },
                "no": {
                    "type": "question",
                    "target": "Q14"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q14"
                }
            }
        },
        "Q14": {
            "text": "Тобі подобається писати тексти, знімати відео, брати інтерв’ю та бути в центрі інформаційних подій?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "C7"
                },
                "no": {
                    "type": "question",
                    "target": "Q15"
                },
                "undecided": {
                    "type": "question",
                    "target": "Q15"
                }
            }
        },
        "Q15": {
            "text": "Ти мрієш організовувати подорожі, відкривати нові країни, створювати екскурсійні маршрути та працювати у сфері гостинності?",
            "transitions": {
                "yes": {
                    "type": "specialty",
                    "target": "J3"
                },
                "no": {
                    "type": "default",
                    "target": "Invite"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q16": {
            "text": "Чи важливо для тебе, щоб майбутня професія давала можливість постійно змінювати обстановку, спілкуватися з новими людьми та не сидіти в офісі?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q15"
                },
                "no": {
                    "type": "default",
                    "target": "Invite"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q17": {
            "text": "На шкільних уроках тобі легше даються точні науки (математика, інформатика), ніж гуманітарні предмети?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q10"
                },
                "no": {
                    "type": "question",
                    "target": "Q4"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q18": {
            "text": "У конфліктній ситуації ти частіше виступаєш як миротворець і психолог, ніж як суддя, що вимагає дотримання правил?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q8"
                },
                "no": {
                    "type": "question",
                    "target": "Q13"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q19": {
            "text": "Тобі комфортніше працювати за чіткими інструкціями та стандартами, ніж постійно вигадувати щось нове з нуля?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q11"
                },
                "no": {
                    "type": "question",
                    "target": "Q14"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
        },
        "Q20": {
            "text": "Ти готовий(а) до публічних виступів та постійної роботи перед аудиторією (у класі, в кадрі чи перед командою)?",
            "transitions": {
                "yes": {
                    "type": "question",
                    "target": "Q7"
                },
                "no": {
                    "type": "question",
                    "target": "Q11"
                },
                "undecided": {
                    "type": "default",
                    "target": "Invite"
                }
            }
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
      screen: 'welcome', // 'welcome' | 'question' | 'specialty' | 'default'
      currentId: null
    };

    this.init();
  }

  init() {
    // Єдиний обробник кліків для всього контейнера (делегування подій)
    this.container.addEventListener('click', (event) => {
      const actionBtn = event.target.closest('[data-action]');
      const answerBtn = event.target.closest('[data-answer]');

      if (actionBtn) {
        const action = actionBtn.dataset.action;
        if (action === 'start' || action === 'restart') {
          this.startQuiz();
        }
      }

      if (answerBtn) {
        this.handleAnswer(answerBtn.dataset.answer);
      }
    });

    this.render();
  }

  startQuiz() {
    this.state = {
      screen: 'question',
      currentId: this.data.entry_point
    };
    this.render();
  }

  handleAnswer(answerKey) {
    const currentQuestion = this.data.questions[this.state.currentId];
    if (!currentQuestion) return;

    const transition = currentQuestion.transitions[answerKey];
    if (!transition) return;

    // Визначення наступного стану на основі типу переходу
    this.state = {
      screen: transition.type, // 'question', 'specialty' або 'default'
      currentId: transition.target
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
        fragment.querySelector('[data-field="question-id"]').textContent = this.state.currentId;
        fragment.querySelector('[data-field="question-text"]').textContent = question.text;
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

      case 'default':
      default:
        fragment = this.getTemplateClone('tpl-default');
        break;
    }

    this.container.appendChild(fragment);
  }
}

// Запуск додатку після завантаження DOM
document.addEventListener('DOMContentLoaded', () => {
  new CareerQuizApp(QUIZ_DATA, '#app-container');
});
