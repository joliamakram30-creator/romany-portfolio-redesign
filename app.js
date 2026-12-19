
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));

app.get('/', (req, res) => {
    const portfolioData = {
        name: "Romany Noshi",
        title: "Social Media Specialist",

        bio: "Social Media Specialist focused on building and growing brand presence through content strategy, creative ideas, audience engagement, and performance analysis.",

        email: "romanynosehy@gmail.com",
        phone: "+20 12 29052714",
        whatsapp: "201229052714",
        location: "Cairo, Egypt",
        portrait: "/images/portrait/romany-bw.webp",

        diploma: "Integrated Marketing Skillset Diploma",
        diplomaDetails: "Workshop with Instructor Talaat Amin",

        stats: [
            { number: "05", label: "Featured Projects" },
            { number: "05", label: "Brand Projects" },
            { number: "Creative", label: "Content Ideas" },
            { number: "Strategic", label: "Content Planning" }
        ],

        brandWall: [
            { name: "Oraimo", logo: "/images/photo_5809907814875468130_y.jpg" },
            { name: "B.Laban", logo: "/images/photo_5809907814875468128_y.jpg" },
            { name: "Maestro", logo: "/images/photo_5809907814875468132_y.jpg" },
            { name: "Squatwolf", logo: "/images/photo_5809907814875468133_y.jpg" },
            { name: "Mavin", logo: "/images/photo_5809907814875468129_x.jpg" }
        ],

        brands: [
            {
                name: "Golden",
                logo: "/images/projects/golden/golden-shield-logo.jpg",
                link: "https://www.facebook.com/share/1AMXRk4NUk/?mibextid=wwXIfr"
            },
            {
                name: "StrapLuxe",
                logo: "/images/projects/strapluxe/strapluxe-logo.jpg",
                link: "https://www.instagram.com/strapluxe.egy?avpt=YWM5N3AwejEwazlo"
            },
            {
                name: "Kyphi Perfumes",
                logo: "/images/projects/kyphiperfums/kyphi-logo.jpg",
                link: "https://www.instagram.com/kyphiperfums?lqvp=YzZ5bG5seGU4azYz"
            },
            {
                name: "City for Construction",
                logo: "/images/projects/city-construction/city-construction-logo.jpg",
                link: "https://www.facebook.com/share/18o3UgCn69/?mibextid=wwXIfr"
            },
            {
                name: "Spark",
                logo: "/images/projects/spark/spark-logo.jpg",
                link: "https://www.facebook.com/share/1AAfSehtWk/?mibextid=wwXIfr"
            }
        ],

        services: [
            {
                icon: "📱",
                title: "Social Media Management",
                description: "Managing and developing brand presence across social media platforms through a clear content approach."
            },
            {
                icon: "✍️",
                title: "Content Strategy",
                description: "Planning content themes and ideas that match the brand identity and target audience."
            },
            {
                icon: "🎨",
                title: "Creative Content",
                description: "Creating ideas for posts, reels, and campaigns that help brands stand out."
            },
            {
                icon: "📊",
                title: "Social Media Analytics",
                description: "Reviewing content performance and identifying opportunities for improvement and growth."
            }
        ],

        projects: [
            {
                id: 1,
                title: "Golden",
                layout: "banner",
                category: "Brand Social Media Marketing",
                description: "A social media project featuring brand-focused creative content and campaign visuals.",
                logo: "/images/projects/golden/golden-shield-logo.jpg",
                gallery: [
                    "/images/projects/golden/golden-shield-logo.jpg",
                    "/images/projects/golden/golden-shield-campaign.jpg"
                ],
                socialLink: "https://www.facebook.com/share/1AMXRk4NUk/?mibextid=wwXIfr"
            },
            {
                id: 2,
                title: "StrapLuxe",
                layout: "violet",
                category: "Fashion & Accessories",
                description: "A social media project for a fashion accessories brand, focusing on product presentation and visual identity.",
                logo: "/images/projects/strapluxe/strapluxe-logo.jpg",
                gallery: [
                    "/images/projects/strapluxe/strapluxe-logo.jpg",
                    "/images/projects/strapluxe/strapluxe-campaign.jpg"
                ],
                socialLink: "https://www.instagram.com/strapluxe.egy?avpt=YWM5N3AwejEwazlo"
            },
            {
                id: 3,
                title: "Kyphi Perfumes",
                layout: "editorial",
                category: "Beauty & Fragrance",
                description: "A social media project for a fragrance brand, highlighting its products and visual identity.",
                logo: "/images/projects/kyphiperfums/kyphi-logo.jpg",
                gallery: [
                    "/images/projects/kyphiperfums/kyphi-logo.jpg",
                    "/images/projects/kyphiperfums/kyphi-campaign.jpg"
                ],
                socialLink: "https://www.instagram.com/kyphiperfums?lqvp=YzZ5bG5seGU4azYz"
            },
            {
                id: 4,
                title: "City for Construction and Building",
                layout: "stack",
                category: "Construction & Building",
                description: "A social media project presenting the company identity and construction-related services.",
                logo: "/images/projects/city-construction/city-construction-logo.jpg",
                gallery: [
                    "/images/projects/city-construction/city-construction-logo.jpg",
                    "/images/projects/city-construction/city-construction-campaign.jpg"
                ],
                socialLink: "https://www.facebook.com/share/18o3UgCn69/?mibextid=wwXIfr"
            },
            {
                id: 5,
                title: "Spark",
                layout: "triptych",
                category: "Brand Social Media Marketing",
                description: "A social media project presenting the brand through creative campaign visuals and content.",
                logo: "/images/projects/spark/spark-logo.jpg",
                gallery: [
                    "/images/projects/spark/spark-logo.jpg",
                    "/images/projects/spark/spark-campaign-1.jpg",
                    "/images/projects/spark/spark-campaign-2.jpg"
                ],
                socialLink: "https://www.facebook.com/share/1AAfSehtWk/?mibextid=wwXIfr"
            }
        ],

        // Figures transcribed from the "totals" row of the Meta Ads Manager screenshots already in the repo.
        // StrapLuxe and Kyphi Perfumes screenshots show no totals row, so no figures are listed for them.
        results: [
            {
                project: "Golden",
                results: "878",
                resultsLabel: "Messaging conversations",
                costPerResult: "11.63",
                spent: "10,214.10",
                scope: "2 campaigns",
                period: "Nov 17 – Dec 16, 2026",
                image: "/images/projects/golden/golden-shield-campaign.jpg"
            },
            {
                project: "City for Construction and Building",
                results: "1,104",
                resultsLabel: "Multiple conversions",
                costPerResult: "25.60",
                spent: "28,255.60",
                scope: "18 campaigns",
                period: "Nov 17 – Dec 16, 2026",
                image: "/images/projects/city-construction/city-construction-campaign.jpg"
            },
            {
                project: "Spark",
                results: "783",
                resultsLabel: "Messaging conversations",
                costPerResult: "12.11",
                spent: "9,479.30",
                scope: "4 campaigns",
                period: "Nov 19 – Dec 18, 2026",
                image: "/images/projects/spark/spark-campaign-1.jpg"
            }
        ],

        caseStudies: [],

        skills: [
            "Social Media Management",
            "Content Strategy",
            "Content Planning",
            "Creative Strategy",
            "Social Media Campaigns",
            "Instagram",
            "Facebook",
            "TikTok",
            "Audience Research",
            "Community Management",
            "Social Media Analytics",
            "Performance Marketing"
        ]
    };

    res.render('index', {
        data: portfolioData
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on: http://localhost:${PORT}`);
    });
}

module.exports = app;
