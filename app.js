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
            "text": "Тобі легше даються точні науки, логічні задачі та робота з інформацією (математика, інформатика, таблиці), ніж гуманітарні предмети та творчість?",
            "transitions": {
                "yes": { "type": "question", "target": "Q2" },
                "no": { "type": "question", "target": "Q3" },
                "undecided": { "type": "question", "target": "Q4" }
            }
        },
        "Q2": {
            "text": "Тобі комфортніше працювати за комп'ютером зі складними системами чи даними наодинці, ніж постійно спілкуватися з клієнтами чи командою?",
            "transitions": {
                "yes": { "type": "question", "target": "Q5" },
                "no": { "type": "question", "target": "Q6" },
                "undecided": { "type": "question", "target": "Q6" }
            }
        },
        "Q3": {
            "text": "Ти отримуєш енергію від активного спілкування, роботи в колективі та взаємодії з людьми?",
            "transitions": {
                "yes": { "type": "question", "target": "Q7" },
                "no": { "type": "question", "target": "Q8" },
                "undecided": { "type": "question", "target": "Q8" }
            }
        },
        "Q4": {
            "text": "У груповій роботі чи шкільних проєктах ти частіше береш на себе роль лідера, який організовує інших, ніж роль виконавця?",
            "transitions": {
                "yes": { "type": "question", "target": "Q6" },
                "no": { "type": "question", "target": "Q8" },
                "undecided": { "type": "question", "target": "Q7" }
            }
        },
        "Q5": {
            "text": "Тобі цікавіше створювати нові програми, сайти чи ігри, ніж аналізувати фінансові показники, бюджети та звіти?",
            "transitions": {
                "yes": { "type": "question", "target": "Q9" },
                "no": { "type": "question", "target": "Q10" },
                "undecided": { "type": "question", "target": "Q10" }
            }
        },
        "Q6": {
            "text": "Тебе більше приваблює світ бізнесу, управління проєктами та фінансами, ніж суспільна сфера, закони чи медіа?",
            "transitions": {
                "yes": { "type": "question", "target": "Q11" },
                "no": { "type": "question", "target": "Q12" },
                "undecided": { "type": "question", "target": "Q12" }
            }
        },
        "Q7": {
            "text": "Тобі подобається навчати, виховувати або тренувати інших, передаючи їм свої знання та навички?",
            "transitions": {
                "yes": { "type": "question", "target": "Q13" },
                "no": { "type": "question", "target": "Q14" },
                "undecided": { "type": "question", "target": "Q14" }
            }
        },
        "Q8": {
            "text": "Тобі комфортніше працювати за чіткими правилами, інструкціями та стандартами, ніж постійно імпровізувати й шукати нові враження?",
            "transitions": {
                "yes": { "type": "question", "target": "Q15" },
                "no": { "type": "question", "target": "Q16" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q9": {
            "text": "Чи готовий(а) ти годинами розбиратися в коді, алгоритмах та шукати помилки в логіці програм?",
            "transitions": {
                "yes": { "type": "specialty", "target": "F2" },
                "no": { "type": "question", "target": "Q10" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q10": {
            "text": "Тобі ближча скрупульозна точність у підрахунку доходів, витрат і податків компанії, ніж прогнозування інвестицій та банківських ризиків?",
            "transitions": {
                "yes": { "type": "specialty", "target": "D1" },
                "no": { "type": "specialty", "target": "D2" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q11": {
            "text": "Ти бачиш себе керівником, який розподіляє завдання і веде команду до мети, а не фінансовим аналітиком?",
            "transitions": {
                "yes": { "type": "specialty", "target": "D3" },
                "no": { "type": "question", "target": "Q10" },
                "undecided": { "type": "question", "target": "Q15" }
            }
        },
        "Q12": {
            "text": "Ти маєш загострене почуття справедливості й хочеш знати закони, щоб захищати правопорядок?",
            "transitions": {
                "yes": { "type": "question", "target": "Q17" },
                "no": { "type": "question", "target": "Q14" },
                "undecided": { "type": "question", "target": "Q14" }
            }
        },
        "Q13": {
            "text": "Спорт, фізична активність та тренування — це твоя головна стихія, в якій ти хочеш розвиватися професійно?",
            "transitions": {
                "yes": { "type": "specialty", "target": "A7" },
                "no": { "type": "question", "target": "Q18" },
                "undecided": { "type": "question", "target": "Q18" }
            }
        },
        "Q14": {
            "text": "Тобі цікавіше створювати медіаконтент (тексти, відео, новини) та бути в центрі інформаційних подій, ніж допомагати людям у складних життєвих ситуаціях?",
            "transitions": {
                "yes": { "type": "question", "target": "Q19" },
                "no": { "type": "question", "target": "Q20" },
                "undecided": { "type": "question", "target": "Q16" }
            }
        },
        "Q15": {
            "text": "Тобі подобається організовувати документообіг, планувати графік керівника та підтримувати порядок в офісі без складних бухгалтерських розрахунків?",
            "transitions": {
                "yes": { "type": "specialty", "target": "D6" },
                "no": { "type": "question", "target": "Q10" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q16": {
            "text": "Ти мрієш про професію, пов'язану з подорожами, створенням туристичних маршрутів та індустрією гостинності?",
            "transitions": {
                "yes": { "type": "question", "target": "Q21" },
                "no": { "type": "question", "target": "Q19" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q17": {
            "text": "Чи готовий(а) ти до дисципліни, високої відповідальності та дій у критичних ситуаціях заради безпеки громадян?",
            "transitions": {
                "yes": { "type": "specialty", "target": "K9" },
                "no": { "type": "question", "target": "Q20" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q18": {
            "text": "Тобі легше та цікавіше знаходити підхід до малюків (дошкільнят) через гру й творчість, ніж проводити шкільні уроки для учнів 1–4 класів?",
            "transitions": {
                "yes": { "type": "question", "target": "Q22" },
                "no": { "type": "specialty", "target": "A3" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q19": {
            "text": "Ти любиш писати, знімати репортажі, брати інтерв'ю та перевіряти факти на достовірність?",
            "transitions": {
                "yes": { "type": "specialty", "target": "C7" },
                "no": { "type": "question", "target": "Q21" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q20": {
            "text": "Ти готовий(а) вислуховувати людей, надавати їм психологічну та соціальну підтримку, захищаючи інтереси вразливих груп?",
            "transitions": {
                "yes": { "type": "specialty", "target": "I10" },
                "no": { "type": "default", "target": "Invite" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q21": {
            "text": "Чи приносить тобі задоволення організація відпочинку для інших, спілкування з туристами та відкриття нових локацій?",
            "transitions": {
                "yes": { "type": "specialty", "target": "J3" },
                "no": { "type": "default", "target": "Invite" },
                "undecided": { "type": "default", "target": "Invite" }
            }
        },
        "Q22": {
            "text": "Чи вистачить тобі терпіння та креативності щодня допомагати маленьким дітям пізнавати світ і готуватися до школи?",
            "transitions": {
                "yes": { "type": "specialty", "target": "A2" },
                "no": { "type": "specialty", "target": "A3" },
                "undecided": { "type": "default", "target": "Invite" }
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
