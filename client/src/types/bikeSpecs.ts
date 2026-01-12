// src/types/bike-specs.ts

// === 1. Рама и геометрия ===
export interface FrameSpecs {
  frameSetSize?: string;        // Размер рамы (S, M, L)
  frameSetSizeSm?: string;      // Альтернативное обозначение
  riderSize?: string;           // Рекомендуемый рост
  bikeType?: string;            // Тип велосипеда
  frameSet?: string;            // Название рамы
  frameMaterials?: string;      // Материал
  bikeWeight?: string;          // Вес
  maxWeight?: string;           // Макс. вес райдера
  maxLoadKg?: string;           // Макс. нагрузка, кг
}

// === 2. Вилка и амортизация ===
export interface ForkSpecs {
  forkType?: string;            // Тип вилки
  forkName?: string;            // Модель вилки
  forkDimension?: string;       // Ход (мм)
  forkOptions?: string;         // Доп. настройки
  forkMyOptions?: string;       // Персональные настройки
  forkSettings?: string;        // Настройки демпфирования
  backAmortization?: string;    // Задний амортизатор
}

// === 3. Трансмиссия ===
export interface DrivetrainSpecs {
  gear?: string;                // Передняя звезда
  frontDropper?: string;        // Передний переключатель
  backDropper?: string;         // Задний переключатель
  cassette?: string;            // Кассета
  chain?: string;               // Цепь
  cranks?: string;              // Шатуны
  speedCapacity?: string;       // Количество скоростей
  groupsetName?: string;        // Группсет (Shimano XT и т.д.)
}

// === 4. Колёса и покрышки ===
export interface WheelsSpecs {
  wheelSize?: string;           // Диаметр (29", 27.5")
  wheels?: string;              // Обода
  rims?: string;                // Ободья
  rimType?: string;             // Тип обода
  wheelsTyre?: string;          // Покрышки
  wheelsCapacity?: string;      // Ширина покрышек
  spokes?: string;
}

// === 5. Тормоза и управление ===
export interface BrakesAndControlsSpecs {
  brakes?: string;              // Тормоза
  brakeType?: 'Механические' | 'Шидравлические'
  shifters?: string;
  handlebar?: string;           // Руль
  frameHandlebarType?: string;  // Тип руля
  grips?: string;               // Ручки
  seatPost?: string;            // Подседельный штырь
  saddle?: string;
  rotators?: string;            // Педали ("без педалей")
  cartridge?: string;           // Каретка
}

// === 6. Прочее ===
export interface OtherSpecs {
  guarantee?: string;           // Гарантия
  frontRear?: string;           // Передняя втулка?
  backRear?: string;
  year?: string; 
  country?: string;
  colorName?: string 
}

// === 7. Основной интерфейс — объединяет всё ===
export interface BikeSpecs
  extends FrameSpecs,
    ForkSpecs,
    DrivetrainSpecs,
    WheelsSpecs,
    BrakesAndControlsSpecs,
    OtherSpecs {}