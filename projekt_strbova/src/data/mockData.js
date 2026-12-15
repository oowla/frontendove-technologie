export const categories = [
  { id: 1, name: 'Womenswear' },
  { id: 2, name: 'Menswear' },
  { id: 3, name: 'Footwear' },
  { id: 4, name: 'Accessories' },
  { id: 5, name: 'Vintage Decor' }
]

export const conditions = [
  { value: 'new_tags', label: 'New with tags' },
  { value: 'new_no_tags', label: 'New without tags' },
  { value: 'very_good', label: 'Very Good' },
  { value: 'good', label: 'Good' },
  { value: 'flawed', label: 'Flawed / Distressed' }
]

export const initialUsers = [
  {
    id: 1,
    username: 'raven_archive',
    email: 'raven@nocturne.sk',
    password: 'password123',
    location: 'Prague, CZ',
    joined: 'October 2024'
  },
  {
    id: 2,
    username: 'lilith_noir',
    email: 'lilith@nocturne.sk',
    password: 'password123',
    location: 'Berlin, Germany',
    joined: 'January 2025'
  }
]

export const initialItems = [
  {
    id: 1,
    seller_id: 1,
    category_id: 1,
    title: 'Buckle Zip Goth Dress',
    description: 'Black zip-front mini dress with side buckles, D-rings, grommets and detachable handcuff chain detail. Iconic 2000s goth aesthetic.',
    price: 55,
    size: 'S',
    brand: 'Lip Service',
    condition_status: 'very_good',
    item_status: 'available',
    images: ['images/dress.jpg']
  },
  {
    id: 2,
    seller_id: 1,
    category_id: 3,
    title: 'Crinkled Patent Platform Shoes',
    description: 'Chunky platform derbies in crinkled black patent leather with classic yellow welt stitching. Barely worn.',
    price: 110,
    size: 'EU 38',
    brand: 'Dr. Martens',
    condition_status: 'very_good',
    item_status: 'available',
    images: ['images/drmartens.jpg']
  },
  {
    id: 3,
    seller_id: 2,
    category_id: 1,
    title: 'Pentagram Hardware Pleated Skirt',
    description: 'Black pleated mini skirt featuring silver pentagram buckles, eyelets and detachable garter straps.',
    price: 42,
    size: 'M',
    brand: 'Killstar',
    condition_status: 'new_no_tags',
    item_status: 'available',
    images: ['images/killstar.jpg']
  },
  {
    id: 4,
    seller_id: 2,
    category_id: 2,
    title: 'Vintage Distressed Police Leather Jacket',
    description: 'Heavyweight genuine vintage leather jacket with natural patina, brass zippers and belted waist.',
    price: 145,
    size: 'L',
    brand: 'Vintage',
    condition_status: 'good',
    item_status: 'available',
    images: ['images/leather_jacket.jpg']
  },
  {
    id: 5,
    seller_id: 1,
    category_id: 1,
    title: 'Red & Black Vinyl Lace-Up Harness Top',
    description: 'Glossy black and crimson metallic vinyl crop top with lace-up chest, silver buckles and cross patch.',
    price: 68,
    size: 'M',
    brand: 'Lip Service',
    condition_status: 'very_good',
    item_status: 'available',
    images: ['images/lip_service.jpg']
  },
  {
    id: 6,
    seller_id: 1,
    category_id: 1,
    title: 'Studded Lace-Up Leather Pants',
    description: 'Statement black faux-leather flared trousers covered in silver studs, O-rings and lace-up details.',
    price: 85,
    size: 'S',
    brand: 'Tripp NYC',
    condition_status: 'new_tags',
    item_status: 'available',
    images: ['images/pants.jpg']
  },
  {
    id: 7,
    seller_id: 2,
    category_id: 4,
    title: 'Studded Handcuff Leather Belt',
    description: 'Black faux-leather belt with pyramid studs and real metal handcuff accent.',
    price: 35,
    size: 'One Size',
    brand: 'Nocturne Archive',
    condition_status: 'new_no_tags',
    item_status: 'available',
    images: ['images/belt.jpg']
  },
  {
    id: 8,
    seller_id: 2,
    category_id: 4,
    title: 'Patent Handcuff Chain Bag',
    description: 'Glossy black patent handbag with chunky silver chain strap and decorative handcuffs.',
    price: 48,
    size: 'One Size',
    brand: 'Vintage',
    condition_status: 'very_good',
    item_status: 'available',
    images: ['images/bag.jpg']
  }
]

export const initialReviews = [
  {
    id: 1,
    reviewee_id: 1,
    reviewer_username: 'lilith_noir',
    rating: 5,
    comment: 'Super fast shipping and the Lip Service top is in mint condition!',
    created_at: '2025-02-10'
  }
]

export const initialConversations = [
  {
    id: 1,
    item_id: 1,
    buyer_id: 2,
    seller_id: 1,
    messages: [
      { id: 1, sender_id: 2, text: 'Hi! Is the buckle dress true to size S?', time: '14:20' },
      { id: 2, sender_id: 1, text: 'Yes, and the side buckles are adjustable!', time: '14:25' }
    ]
  }
]