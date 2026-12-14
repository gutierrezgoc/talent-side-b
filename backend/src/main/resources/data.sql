INSERT INTO products (title, artist, genre, format, price, stock, image_url)
SELECT *
FROM (
    VALUES
        ('Abbey Road', 'The Beatles', 'Rock', 'VINYL', 29.99, 10, '/images/vinyl.png'),
        ('Thriller', 'Michael Jackson', 'Pop', 'CD', 14.99, 15, '/images/cd.png'),
        ('Rumours', 'Fleetwood Mac', 'Rock', 'VINYL', 27.99, 8, '/images/vinyl.png'),
        ('Back to Black', 'Amy Winehouse', 'Soul', 'VINYL', 24.99, 6, '/images/vinyl.png'),
        ('Nevermind', 'Nirvana', 'Grunge', 'CD', 12.99, 12, '/images/cd.png'),
        ('Random Access Memories', 'Daft Punk', 'Electronic', 'VINYL', 34.99, 5, '/images/vinyl.png'),
        ('AM', 'Arctic Monkeys', 'Indie', 'VINYL', 25.99, 7, '/images/vinyl.png'),
        ('21', 'Adele', 'Pop', 'CD', 11.99, 20, '/images/cd.png'),
        ('The Dark Side of the Moon', 'Pink Floyd', 'Rock', 'VINYL', 32.99, 4, '/images/vinyl.png'),
        ('Hybrid Theory', 'Linkin Park', 'Rock', 'CD', 13.99, 9, '/images/cd.png'),
        ('Discovery', 'Daft Punk', 'Electronic', 'CD', 15.99, 0, '/images/cd.png'),
        ('Born to Die', 'Lana Del Rey', 'Pop', 'VINYL', 28.99, 3, '/images/vinyl.png'),
        ('Eternal Sunshine', 'Ariana Grande', 'Pop', 'VINYL', 29.99, 10, '/images/vinyl.png'),
        ('Planet Her', 'Doja Cat', 'Hip Hop', 'CD', 16.99, 8, '/images/cd.png'),
        ('Starboy', 'The Weeknd', 'R&B', 'VINYL', 32.99, 6, '/images/vinyl.png'),
        ('you seem pretty sad for a girl so in love', 'Olivia Rodrigo', 'Pop', 'CD', 17.99, 12, '/images/cd.png'),
        ('LUX', 'Rosalía', 'Pop', 'VINYL', 34.99, 15, '/images/vinyl.png'),
        ('Hatful of Hollow', 'The Smiths', 'Indie', 'VINYL', 26.99, 4, '/images/vinyl.png')
) AS initial_products(title, artist, genre, format, price, stock, image_url)
WHERE NOT EXISTS (SELECT 1 FROM products);