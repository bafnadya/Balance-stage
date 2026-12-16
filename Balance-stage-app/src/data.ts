export type StudentStatus = 'stable' | 'attention' | 'growth'

export type TopicResult = {
  name: string
  value: number
}

export type Student = {
  id: string
  name: string
  shortName: string
  initials: string
  average: number
  progress: number
  lastScore: number
  status: StudentStatus
  strong: string[]
  weak: string[]
  history: { work: string; score: number }[]
  topics: TopicResult[]
}

export type Task = {
  source?: string
  grade?: string
  subject?: string
  answerType?: string
  id: string
  number: string
  topic: string
  text: string
  answer: string
  difficulty: 'Базовый' | 'Повышенный'
}

export const studentsSeed: Student[] = [
  {
    id: 's1', name: 'Алексеева Софья', shortName: 'Софья Алексеева', initials: 'АС',
    average: 92, progress: 8, lastScore: 100, status: 'growth',
    strong: ['Линейные уравнения', 'Вычисления'], weak: ['Задачи на движение'],
    history: [{ work: 'Диагностика', score: 74 }, { work: 'Работа №1', score: 82 }, { work: 'Работа №2', score: 88 }, { work: 'Работа №3', score: 100 }],
    topics: [{ name: 'Уравнения', value: 96 }, { name: 'Выражения', value: 92 }, { name: 'Проценты', value: 84 }, { name: 'Функции', value: 78 }],
  },
  {
    id: 's2', name: 'Белов Марк', shortName: 'Марк Белов', initials: 'БМ',
    average: 84, progress: 4, lastScore: 83, status: 'stable',
    strong: ['Преобразование выражений'], weak: ['Дроби'],
    history: [{ work: 'Диагностика', score: 70 }, { work: 'Работа №1', score: 78 }, { work: 'Работа №2', score: 80 }, { work: 'Работа №3', score: 83 }],
    topics: [{ name: 'Уравнения', value: 88 }, { name: 'Выражения', value: 90 }, { name: 'Проценты', value: 72 }, { name: 'Функции', value: 80 }],
  },
  {
    id: 's3', name: 'Власова Арина', shortName: 'Арина Власова', initials: 'ВА',
    average: 61, progress: -3, lastScore: 50, status: 'attention',
    strong: ['Простые вычисления'], weak: ['Перенос слагаемых', 'Дроби'],
    history: [{ work: 'Диагностика', score: 66 }, { work: 'Работа №1', score: 64 }, { work: 'Работа №2', score: 63 }, { work: 'Работа №3', score: 50 }],
    topics: [{ name: 'Уравнения', value: 52 }, { name: 'Выражения', value: 68 }, { name: 'Проценты', value: 59 }, { name: 'Функции', value: 46 }],
  },
  {
    id: 's4', name: 'Громов Илья', shortName: 'Илья Громов', initials: 'ГИ',
    average: 76, progress: 10, lastScore: 83, status: 'growth',
    strong: ['Линейные уравнения'], weak: ['Задачи на проценты'],
    history: [{ work: 'Диагностика', score: 54 }, { work: 'Работа №1', score: 62 }, { work: 'Работа №2', score: 72 }, { work: 'Работа №3', score: 83 }],
    topics: [{ name: 'Уравнения', value: 86 }, { name: 'Выражения', value: 74 }, { name: 'Проценты', value: 58 }, { name: 'Функции', value: 70 }],
  },
  {
    id: 's5', name: 'Дмитриева Мия', shortName: 'Мия Дмитриева', initials: 'ДМ',
    average: 88, progress: 2, lastScore: 100, status: 'stable',
    strong: ['Функции', 'Вычисления'], weak: ['Текстовые задачи'],
    history: [{ work: 'Диагностика', score: 80 }, { work: 'Работа №1', score: 84 }, { work: 'Работа №2', score: 86 }, { work: 'Работа №3', score: 100 }],
    topics: [{ name: 'Уравнения', value: 90 }, { name: 'Выражения', value: 86 }, { name: 'Проценты', value: 82 }, { name: 'Функции', value: 94 }],
  },
  {
    id: 's6', name: 'Егоров Тимофей', shortName: 'Тимофей Егоров', initials: 'ЕТ',
    average: 58, progress: 1, lastScore: 50, status: 'attention',
    strong: ['Подстановка значений'], weak: ['Знаки при вычитании', 'Дроби'],
    history: [{ work: 'Диагностика', score: 52 }, { work: 'Работа №1', score: 60 }, { work: 'Работа №2', score: 55 }, { work: 'Работа №3', score: 50 }],
    topics: [{ name: 'Уравнения', value: 48 }, { name: 'Выражения', value: 64 }, { name: 'Проценты', value: 52 }, { name: 'Функции', value: 44 }],
  },
  {
    id: 's7', name: 'Котова Ева', shortName: 'Ева Котова', initials: 'КЕ',
    average: 81, progress: 6, lastScore: 83, status: 'growth',
    strong: ['Выражения', 'Проценты'], weak: ['Функции'],
    history: [{ work: 'Диагностика', score: 68 }, { work: 'Работа №1', score: 70 }, { work: 'Работа №2', score: 78 }, { work: 'Работа №3', score: 83 }],
    topics: [{ name: 'Уравнения', value: 82 }, { name: 'Выражения', value: 88 }, { name: 'Проценты', value: 84 }, { name: 'Функции', value: 66 }],
  },
  {
    id: 's8', name: 'Лебедев Никита', shortName: 'Никита Лебедев', initials: 'ЛН',
    average: 64, progress: -1, lastScore: 67, status: 'attention',
    strong: ['Простые уравнения'], weak: ['Раскрытие скобок'],
    history: [{ work: 'Диагностика', score: 66 }, { work: 'Работа №1', score: 62 }, { work: 'Работа №2', score: 65 }, { work: 'Работа №3', score: 67 }],
    topics: [{ name: 'Уравнения', value: 68 }, { name: 'Выражения', value: 54 }, { name: 'Проценты', value: 62 }, { name: 'Функции', value: 58 }],
  },
]

export const classHistory = [
  { work: 'Диагностика', average: 65, previous: 63 },
  { work: 'Работа №1', average: 70, previous: 68 },
  { work: 'Работа №2', average: 73, previous: 71 },
  { work: 'Работа №3', average: 78, previous: 74 },
]

export const classTopics: TopicResult[] = [
  { name: 'Линейные уравнения', value: 82 },
  { name: 'Выражения', value: 76 },
  { name: 'Проценты', value: 68 },
  { name: 'Дроби', value: 57 },
  { name: 'Функции', value: 64 },
]

export const tasksSeed: Task[] = [
  { id: 't1', number: 'ЛУ-017', topic: 'Перенос слагаемых', text: 'Решите уравнение: 7x − 18 = 3x + 14.', answer: '8', difficulty: 'Базовый' },
  { id: 't2', number: 'ЛУ-021', topic: 'Перенос слагаемых', text: 'Найдите корень уравнения: 9 − 5x = 2x + 30.', answer: '-3', difficulty: 'Базовый' },
  { id: 't3', number: 'ЛУ-024', topic: 'Перенос слагаемых', text: 'Решите уравнение и выполните проверку: 4(x + 2) = 2x + 18.', answer: '5', difficulty: 'Повышенный' },
  { id: 't4', number: 'ДР-008', topic: 'Дроби', text: 'Вычислите: 3/4 + 5/8. Ответ запишите несократимой дробью.', answer: '11/8', difficulty: 'Базовый' },
  { id: 't5', number: 'ДР-013', topic: 'Дроби', text: 'Найдите значение выражения: 7/9 − 1/6.', answer: '11/18', difficulty: 'Базовый' },
  { id: 't6', number: 'ДР-019', topic: 'Дроби', text: 'Решите уравнение: x/3 + 1/2 = 5/6.', answer: '1', difficulty: 'Повышенный' },
  { id: 't7', number: 'ЗН-004', topic: 'Знаки при вычитании', text: 'Найдите значение выражения: −8 − (−15) + (−4).', answer: '3', difficulty: 'Базовый' },
  { id: 't8', number: 'ЗН-011', topic: 'Знаки при вычитании', text: 'Решите уравнение: 12 − 4x = 28.', answer: '-4', difficulty: 'Базовый' },
  { id: 't9', number: 'РС-006', topic: 'Раскрытие скобок', text: 'Упростите выражение: 3(2a − 5) − 4(a − 2).', answer: '2a-7', difficulty: 'Базовый' },
  { id: 't10', number: 'РС-014', topic: 'Раскрытие скобок', text: 'Решите уравнение: 5(x − 1) − 2x = 13.', answer: '6', difficulty: 'Повышенный' },
]

export const controlQuestions = [
  { id: 1, text: '3x + 5 = 26', answer: '7', topic: 'Линейные уравнения', error: 'Вычислительная ошибка' },
  { id: 2, text: '4x − 7 = 2x + 5', answer: '6', topic: 'Перенос слагаемых', error: 'Ошибка при переносе слагаемых' },
  { id: 3, text: '5 − 3x = 17', answer: '-4', topic: 'Знаки при вычитании', error: 'Неверный знак при делении' },
  { id: 4, text: '2(x + 3) = 20', answer: '7', topic: 'Раскрытие скобок', error: 'Ошибка при раскрытии скобок' },
  { id: 5, text: 'x/4 + 2 = 5', answer: '12', topic: 'Дроби', error: 'Ошибка в действиях с дробями' },
  { id: 6, text: '0,5x − 1 = 2', answer: '6', topic: 'Дроби', error: 'Ошибка в действиях с десятичной дробью' },
]

export const answerPresets: Record<string, string[]> = {
  s1: ['7', '6', '-4', '7', '12', '6'],
  s2: ['7', '6', '-4', '7', '12', '6'],
  s3: ['7', '8', '4', '7', '3', '6'],
  s4: ['7', '6', '-4', '5', '12', '6'],
  s5: ['7', '6', '-4', '7', '12', '6'],
  s6: ['6', '8', '4', '7', '9', '4'],
  s7: ['7', '6', '-4', '7', '12', '6'],
  s8: ['7', '6', '4', '5', '12', '6'],
}
