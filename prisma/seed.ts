import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const categories = [
  { name: 'Мужская одежда', slug: 'men' },
  { name: 'Женская одежда', slug: 'women' },
  { name: 'Обувь', slug: 'shoes' },
  { name: 'Аксессуары', slug: 'accessories' },
];

const sellers = [
  {
    name: 'UrbanWear',
    slug: 'urbanwear',
    logoUrl: 'https://picsum.photos/seed/urbanwear/100',
    description: 'Стритвир и повседневная одежда',
    rating: 4.6,
  },
  {
    name: 'KZ Fashion House',
    slug: 'kz-fashion-house',
    logoUrl: 'https://picsum.photos/seed/kzfashion/100',
    description: 'Локальный бренд одежды премиум-класса',
    rating: 4.8,
  },
  {
    name: 'StepStyle',
    slug: 'stepstyle',
    logoUrl: 'https://picsum.photos/seed/stepstyle/100',
    description: 'Обувь на любой сезон',
    rating: 4.4,
  },
  {
    name: 'AccessoryHub',
    slug: 'accessoryhub',
    logoUrl: 'https://picsum.photos/seed/accessoryhub/100',
    description: 'Сумки, ремни, украшения',
    rating: 4.2,
  },
  {
    name: 'EcoThread',
    slug: 'ecothread',
    logoUrl: 'https://picsum.photos/seed/ecothread/100',
    description: 'Одежда из эко-материалов',
    rating: 4.7,
  },
];

function products(categoryIds: Record<string, string>, sellerIds: Record<string, string>) {
  return [
    { title: 'Мужская футболка Basic', price: 4500, category: 'men', seller: 'urbanwear', sizes: ['S', 'M', 'L', 'XL'], colors: ['чёрный', 'белый'] },
    { title: 'Худи Oversize', price: 12900, category: 'men', seller: 'urbanwear', sizes: ['M', 'L', 'XL'], colors: ['серый', 'хаки'] },
    { title: 'Джинсы Slim Fit', price: 15900, category: 'men', seller: 'kz-fashion-house', sizes: ['M', 'L'], colors: ['синий'] },
    { title: 'Рубашка льняная', price: 9900, category: 'men', seller: 'ecothread', sizes: ['S', 'M', 'L'], colors: ['бежевый', 'белый'] },
    { title: 'Спортивные шорты', price: 5900, category: 'men', seller: 'urbanwear', sizes: ['S', 'M', 'L', 'XL'], colors: ['чёрный'] },
    { title: 'Куртка-бомбер', price: 24900, category: 'men', seller: 'kz-fashion-house', sizes: ['M', 'L', 'XL'], colors: ['олива'] },
    { title: 'Свитер вязаный', price: 13900, category: 'men', seller: 'ecothread', sizes: ['M', 'L'], colors: ['синий', 'серый'] },
    { title: 'Платье летнее', price: 11900, category: 'women', seller: 'kz-fashion-house', sizes: ['XS', 'S', 'M'], colors: ['красный', 'жёлтый'] },
    { title: 'Блузка шёлковая', price: 14900, category: 'women', seller: 'kz-fashion-house', sizes: ['S', 'M', 'L'], colors: ['белый', 'розовый'] },
    { title: 'Юбка миди', price: 8900, category: 'women', seller: 'ecothread', sizes: ['XS', 'S', 'M', 'L'], colors: ['чёрный'] },
    { title: 'Кардиган оверсайз', price: 13500, category: 'women', seller: 'urbanwear', sizes: ['S', 'M', 'L'], colors: ['бежевый'] },
    { title: 'Джинсы клёш', price: 16900, category: 'women', seller: 'kz-fashion-house', sizes: ['XS', 'S', 'M'], colors: ['синий'] },
    { title: 'Топ хлопковый', price: 4900, category: 'women', seller: 'ecothread', sizes: ['XS', 'S', 'M', 'L'], colors: ['белый', 'чёрный'] },
    { title: 'Пальто шерстяное', price: 34900, category: 'women', seller: 'kz-fashion-house', sizes: ['S', 'M', 'L'], colors: ['серый', 'чёрный'] },
    { title: 'Кроссовки повседневные', price: 21900, category: 'shoes', seller: 'stepstyle', sizes: ['39', '40', '41', '42', '43'], colors: ['белый'] },
    { title: 'Ботинки зимние', price: 28900, category: 'shoes', seller: 'stepstyle', sizes: ['40', '41', '42', '43', '44'], colors: ['чёрный', 'коричневый'] },
    { title: 'Кеды классические', price: 16900, category: 'shoes', seller: 'stepstyle', sizes: ['38', '39', '40', '41'], colors: ['синий', 'белый'] },
    { title: 'Сандалии летние', price: 9900, category: 'shoes', seller: 'stepstyle', sizes: ['37', '38', '39', '40'], colors: ['бежевый'] },
    { title: 'Туфли деловые', price: 25900, category: 'shoes', seller: 'kz-fashion-house', sizes: ['39', '40', '41', '42'], colors: ['чёрный'] },
    { title: 'Угги тёплые', price: 19900, category: 'shoes', seller: 'stepstyle', sizes: ['36', '37', '38', '39'], colors: ['серый'] },
    { title: 'Сумка кожаная', price: 22900, category: 'accessories', seller: 'accessoryhub', sizes: ['one size'], colors: ['чёрный', 'коричневый'] },
    { title: 'Ремень кожаный', price: 6900, category: 'accessories', seller: 'accessoryhub', sizes: ['one size'], colors: ['чёрный'] },
    { title: 'Шапка вязаная', price: 4900, category: 'accessories', seller: 'ecothread', sizes: ['one size'], colors: ['серый', 'синий'] },
    { title: 'Шарф шерстяной', price: 5900, category: 'accessories', seller: 'ecothread', sizes: ['one size'], colors: ['бордовый'] },
    { title: 'Рюкзак городской', price: 17900, category: 'accessories', seller: 'urbanwear', sizes: ['one size'], colors: ['чёрный', 'хаки'] },
    { title: 'Очки солнцезащитные', price: 8900, category: 'accessories', seller: 'accessoryhub', sizes: ['one size'], colors: ['чёрный'] },
    { title: 'Перчатки кожаные', price: 7900, category: 'accessories', seller: 'accessoryhub', sizes: ['S', 'M', 'L'], colors: ['чёрный', 'коричневый'] },
    { title: 'Кепка бейсболка', price: 3900, category: 'accessories', seller: 'urbanwear', sizes: ['one size'], colors: ['чёрный', 'белый'] },
  ].map((p, i) => ({
    title: p.title,
    description: `${p.title} от ${p.seller}`,
    price: p.price,
    currency: 'KZT',
    imageUrl: `https://picsum.photos/seed/product-${i}/400/500`,
    sizes: p.sizes,
    colors: p.colors,
    inStock: true,
    sellerUrl: `https://example-${p.seller}.kz/product/${i}`,
    categoryId: categoryIds[p.category],
    sellerId: sellerIds[p.seller],
  }));
}

async function main() {
  const categoryIds: Record<string, string> = {};
  for (const c of categories) {
    const created = await prisma.category.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
    categoryIds[c.slug] = created.id;
  }

  const sellerIds: Record<string, string> = {};
  for (const s of sellers) {
    const created = await prisma.seller.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
    sellerIds[s.slug] = created.id;
  }

  await prisma.product.deleteMany();
  await prisma.product.createMany({
    data: products(categoryIds, sellerIds),
  });

  console.log('Сид завершён: продавцы, категории и товары созданы.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
