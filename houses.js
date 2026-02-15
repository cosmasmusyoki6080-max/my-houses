let defaultHouses = [
  {
    title: "Modern Bedsitter in Thika Town",
    location: "Thika",
    price: 6500,
    type: "Bedsitter",
    image: "https://images.unsplash.com/photo-1560185127-6a8c0b7c0e64?auto=format&fit=crop&w=900&q=80",
    phone: "0794220463",
    description: "Clean bedsitter near Thika town, secure compound, water available, WiFi ready.",
    featured: true
  },
  {
    title: "Spacious 1 Bedroom in Nairobi Kasarani",
    location: "Nairobi",
    price: 15000,
    type: "1 Bedroom",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    phone: "0712345678",
    description: "Beautiful 1 bedroom apartment, parking available, gated area, water 24/7.",
    featured: true
  },
  {
    title: "Affordable Bedsitter in Murang'a Town",
    location: "Murang'a",
    price: 5500,
    type: "Bedsitter",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    phone: "0722334455",
    description: "Affordable bedsitter near Murang'a CBD, electricity & water available.",
    featured: false
  },
  {
    title: "2 Bedroom Apartment in Kiambu",
    location: "Kiambu",
    price: 22000,
    type: "2 Bedroom",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=900&q=80",
    phone: "0700112233",
    description: "Modern 2 bedroom, spacious rooms, secure environment, parking available.",
    featured: true
  },
  {
    title: "Hostel Rooms near Murang'a University",
    location: "Murang'a",
    price: 4000,
    type: "Hostel",
    image: "https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?auto=format&fit=crop&w=900&q=80",
    phone: "0799887766",
    description: "Affordable student hostel rooms, WiFi available, security 24/7.",
    featured: false
  },
  {
    title: "Luxury 3 Bedroom in Mombasa Nyali",
    location: "Mombasa",
    price: 45000,
    type: "3 Bedroom",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    phone: "0733445566",
    description: "Luxury 3 bedroom apartment near beach, furnished, swimming pool available.",
    featured: true
  },
  {
    title: "Cheap Bedsitter in Ruiru",
    location: "Ruiru",
    price: 5000,
    type: "Bedsitter",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=900&q=80",
    phone: "0794111111",
    description: "Affordable bedsitter in Ruiru, water available, secure place.",
    featured: false
  },
  {
    title: "2 Bedroom House in Machakos",
    location: "Machakos",
    price: 18000,
    type: "2 Bedroom",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    phone: "0788776655",
    description: "Beautiful 2 bedroom in Machakos, quiet neighborhood, spacious compound.",
    featured: false
  },
  {
    title: "Shop Space for Rent in Nairobi CBD",
    location: "Nairobi",
    price: 30000,
    type: "Shop",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    phone: "0722121212",
    description: "Prime shop location in CBD, high customer traffic, ready electricity.",
    featured: true
  },
  {
    title: "1 Bedroom in Thika Makongeni",
    location: "Thika",
    price: 11000,
    type: "1 Bedroom",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    phone: "0700998877",
    description: "Nice 1 bedroom, clean environment, water 24/7, security guard.",
    featured: false
  },
  {
    title: "Bedsitter in Kiambu Town",
    location: "Kiambu",
    price: 6000,
    type: "Bedsitter",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    phone: "0794001122",
    description: "Bedsitter near Kiambu town, secure place, water available.",
    featured: false
  },
  {
    title: "2 Bedroom in Nairobi Embakasi",
    location: "Nairobi",
    price: 20000,
    type: "2 Bedroom",
    image: "https://images.unsplash.com/photo-1560448075-bb4caa6c06f9?auto=format&fit=crop&w=900&q=80",
    phone: "0744556677",
    description: "Spacious 2 bedroom apartment, parking available, secure area.",
    featured: false
  },
  {
    title: "Hostel Rooms in Thika",
    location: "Thika",
    price: 3500,
    type: "Hostel",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
    phone: "0794555666",
    description: "Affordable hostel rooms with WiFi and good security.",
    featured: false
  },
  {
    title: "3 Bedroom Maisonette in Kiambu",
    location: "Kiambu",
    price: 38000,
    type: "3 Bedroom",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
    phone: "0722998877",
    description: "Beautiful maisonette, spacious rooms, modern kitchen, parking available.",
    featured: true
  },
  {
    title: "1 Bedroom in Murang'a",
    location: "Murang'a",
    price: 9000,
    type: "1 Bedroom",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    phone: "0794333222",
    description: "Nice 1 bedroom in Murang'a, secure place, water available.",
    featured: false
  },
  {
    title: "Bedsitter in Nairobi Roysambu",
    location: "Nairobi",
    price: 8000,
    type: "Bedsitter",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    phone: "0700123987",
    description: "Modern bedsitter, tiled floor, balcony view, security 24/7.",
    featured: true
  },
  {
    title: "2 Bedroom in Mombasa Bamburi",
    location: "Mombasa",
    price: 25000,
    type: "2 Bedroom",
    image: "https://images.unsplash.com/photo-1560185127-6a8c0b7c0e64?auto=format&fit=crop&w=900&q=80",
    phone: "0788445566",
    description: "Nice 2 bedroom near Bamburi beach, parking and water available.",
    featured: false
  },
  {
    title: "Shop Space in Thika Town",
    location: "Thika",
    price: 18000,
    type: "Shop",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    phone: "0794999000",
    description: "Shop space available near Thika town, suitable for biashara.",
    featured: false
  },
  {
    title: "3 Bedroom Apartment in Nairobi Westlands",
    location: "Nairobi",
    price: 50000,
    type: "3 Bedroom",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498c?auto=format&fit=crop&w=900&q=80",
    phone: "0711887766",
    description: "Luxury 3 bedroom in Westlands, modern finishing, parking, balcony view.",
    featured: true
  },
  {
    title: "Cheap Bedsitter in Machakos",
    location: "Machakos",
    price: 4500,
    type: "Bedsitter",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    phone: "0700992233",
    description: "Affordable bedsitter in Machakos, quiet area, secure compound.",
    featured: false
  }
];
