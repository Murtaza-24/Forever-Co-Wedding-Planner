document.addEventListener('DOMContentLoaded', () => {

    // --- Hardcoded Database with Stunning Unsplash Wedding Locations ---
    const VENUES = [
        {
            id: "v1",
            name: "The Rosewood Barn",
            location: "Nashville, TN",
            capacity: 150,
            price: 3200,
            style: "Rustic",
            rating: "4.9",
            image: "https://diqmdwhttngxa.cloudfront.net/61677/11882/AW_BLOG-79_3000.jpg?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://lunaandlarkphoto.com/wp-content/uploads/2022/04/summer-rosewood-farms-wedding-maryalnd-wedding-photographer-rebecca-renner-photography_0032-1024x683.jpg?q=80&w=800&auto=format&fit=crop",
                "https://lunaandlarkphoto.com/wp-content/uploads/2022/04/summer-rosewood-farms-wedding-maryalnd-wedding-photographer-rebecca-renner-photography_0033-1024x767.jpg?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v2",
            name: "Glasshouse Pavilions",
            location: "Seattle, WA",
            capacity: 120,
            price: 4500,
            style: "Modern",
            rating: "4.8",
            image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v3",
            name: "Secret Garden Estates",
            location: "Savannah, GA",
            capacity: 200,
            price: 3800,
            style: "Garden",
            rating: "4.7",
            image: "https://cdn0.hitched.co.uk/vendor/3359/3_2/960/jpg/20230601-julie-matt-the-secret-garden-077-websize_4_193359-170255023640962.jpeg?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://cdn0.hitched.co.uk/vendor/3359/3_2/640/jpg/wedding-15_4_193359-170255180750032.webp?q=80&w=800&auto=format&fit=crop",
                "https://cdn0.hitched.co.uk/vendor/3359/3_2/640/jpg/wedding-288_4_193359-170255055040923.webp?q=80&w=600&auto=format&fit=crop",
                "https://cdn0.hitched.co.uk/vendor/3359/3_2/640/jpg/wedding-193_4_193359-170255055680789.webp?q=80&w=600&auto=format&fit=crop",
                "https://cdn0.hitched.co.uk/vendor/3359/3_2/640/jpg/953-_4_193359-170255358063469.webp?q=80&w=600&auto=format&fit=crop",
                "https://cdn0.hitched.co.uk/vendor/3359/3_2/640/jpg/177-_4_193359-170255121870582.webp?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v4",
            name: "Chateau Grand Vista",
            location: "Napa Valley, CA",
            capacity: 250,
            price: 6800,
            style: "Historic",
            rating: "5.0",
            image: "https://www.chateaugrande.com/wp-content/uploads/2025/04/banner2.jpg?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://cdn.wezoree.com/upload/user_photos/5829/preview-venues-the-chateau-grande-hotel-portfolio-photo-120177.jpg?q=80&w=800&auto=format&fit=crop",
                "https://www.chateaugrande.com/wp-content/uploads/2025/04/grande_230429_2358-1.jpg?q=80&w=600&auto=format&fit=crop",
                "https://www.chateaugrande.com/wp-content/uploads/2025/04/EBDB-CGH-Oysters.jpg?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v5",
            name: "Azure Coast Sands",
            location: "Miami, FL",
            capacity: 180,
            price: 5200,
            style: "Beach",
            rating: "4.6",
            image: "https://images.unsplash.com/photo-1475721042966-f829c9b42aab?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://images.unsplash.com/photo-1475721042966-f829c9b42aab?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v6",
            name: "Highland Stone Manor",
            location: "Denver, CO",
            capacity: 160,
            price: 4100,
            style: "Historic",
            rating: "4.8",
            image: "https://weddingvenuemap.com/wp-content/uploads/2018/05/highland-manor-ca0470de-2400x1600.webp?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://weddingvenuemap.com/wp-content/uploads/2018/05/highland-manor-ca0470de-2400x1600.webp?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1494548162494-384bba4ab999?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v7",
            name: "Sylvan Woodlands",
            location: "Portland, OR",
            capacity: 140,
            price: 3400,
            style: "Rustic",
            rating: "4.9",
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v8",
            name: "The Grand Atrium",
            location: "Chicago, IL",
            capacity: 300,
            price: 7500,
            style: "Modern",
            rating: "4.7",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v9",
            name: "Magnolia Courtyards",
            location: "Charleston, SC",
            capacity: 130,
            price: 3600,
            style: "Garden",
            rating: "4.8",
            image: "https://www.magnoliahotels.com/site/assets/files/26192/knaus0849.2000x0.jpg?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://www.magnoliahotels.com/site/assets/files/26192/2a6a2357_websize.2000x0.jpg?q=80&w=800&auto=format&fit=crop",
                "https://www.magnoliahotels.com/site/assets/files/26192/0s3a1940.2000x0.jpg?q=80&w=600&auto=format&fit=crop",
                "https://www.magnoliahotels.com/site/assets/files/26192/haussler-lemek-257.2000x0.jpg?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=600&auto=format&fit=crop"
            ]
        },
        {
            id: "v10",
            name: "Emerald Vista Cliffs",
            location: "Big Sur, CA",
            capacity: 110,
            price: 5900,
            style: "Beach",
            rating: "4.9",
            image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=800&auto=format&fit=crop",
            gallery: [
                "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=600&auto=format&fit=crop"
            ]
        }
    ];

    const defaultChecklist = [
        { cat: 'Venue', tasks: ['Book Ceremony Venue', 'Book Reception Venue', 'Pay Venue Deposit', 'Confirm Menu Tasting', 'Finalize Floor Plan', 'Submit Final Headcount'] },
        { cat: 'Catering', tasks: ['Hire Caterer', 'Choose Menu Style', 'Schedule Tasting', 'Select Signature Drinks', 'Order Wedding Cake', 'Finalize Dietary Needs'] },
        { cat: 'Photography', tasks: ['Research Photographers', 'Book Engagement Shoot', 'Hire Photographer', 'Hire Videographer', 'Create Shot List', 'Finalize Timeline'] },
        { cat: 'Flowers', tasks: ['Hire Florist', 'Choose Color Palette', 'Select Bouquets', 'Design Centerpieces', 'Order Boutonnieres', 'Confirm Delivery Time'] },
        { cat: 'Music', tasks: ['Hire Band/DJ', 'Choose Processional Song', 'Choose First Dance', 'Create Do Not Play List', 'Finalize Reception Playlist', 'Confirm Equipment Needs'] }
    ];

    let checklistData = JSON.parse(localStorage.getItem('forever_checklist'));
    if (!checklistData) {
        checklistData = [];
        let idCounter = 1;
        defaultChecklist.forEach(c => {
            c.tasks.forEach(t => {
                checklistData.push({ id: idCounter++, category: c.cat, name: t, done: false, date: '' });
            });
        });
    }

    const budgetColors = ['#B76E79', '#87A878', '#D3B88C', '#A89F91', '#E6C2C0', '#6B7A68', '#C1B0A3'];
    let budgetData = JSON.parse(localStorage.getItem('forever_budget')) || [
        { cat: 'Venue', est: 5000, act: 0, color: budgetColors[0] },
        { cat: 'Catering', est: 4000, act: 0, color: budgetColors[1] },
        { cat: 'Dress/Attire', est: 1500, act: 0, color: budgetColors[2] },
        { cat: 'Photography', est: 2500, act: 0, color: budgetColors[3] },
        { cat: 'Florist', est: 1200, act: 0, color: budgetColors[4] },
        { cat: 'Music/DJ', est: 1000, act: 0, color: budgetColors[5] },
        { cat: 'Misc', est: 800, act: 0, color: budgetColors[6] }
    ];

    const VENDORS = [
        { type: 'Photographer', name: 'Lumina Lens', price: '$2,500+' },
        { type: 'Photographer', name: 'Golden Hour Co.', price: '$3,200+' },
        { type: 'Caterer', name: 'Bite & Banquet', price: '$85/pp' },
        { type: 'Caterer', name: 'The Rustic Fork', price: '$65/pp' },
        { type: 'Florist', name: 'Petal & Stem', price: '$1,200+' },
        { type: 'Florist', name: 'Wildflower Works', price: '$1,800+' },
        { type: 'DJ', name: 'Spin Master G', price: '$1,000+' },
        { type: 'DJ', name: 'SoundWave Ent.', price: '$1,500+' }
    ];

    // --- SVG Icons ---
    const starSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="vertical-align: middle;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
    const checkSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    // --- DOM Elements ---
    const views = document.querySelectorAll('.view');
    const navItems = document.querySelectorAll('.nav-item');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    // --- App Navigation & Orchestration ---
    window.app = {
        nav: (target) => {
            views.forEach(v => v.classList.remove('active'));
            document.getElementById(`view-${target}`).classList.add('active');
            navItems.forEach(n => {
                n.classList.remove('active');
                if(n.getAttribute('data-target') === target) n.classList.add('active');
            });
            navLinks.classList.remove('active');
            window.scrollTo(0,0);
        },
        openVenue: (id) => {
            const venue = VENUES.find(v => v.id === id);
            if(!venue) return;
            
            document.getElementById('vdName').textContent = venue.name;
            document.getElementById('vdLocation').textContent = venue.location;
            document.getElementById('vdCapacity').textContent = venue.capacity;
            document.getElementById('vdPrice').textContent = `$${venue.price}`;
            document.getElementById('vdDesc').textContent = `Experience the magic of ${venue.name}. Nestled in beautiful scenery near ${venue.location}, this pristine ${venue.style.toLowerCase()} estate offers historic character, high-capacity hosting capabilities, and premium event options to tailor an completely unforgettable atmosphere for your wedding.`;
            
            // Map the individual gallery array links securely to the DOM placeholders
            for(let i = 1; i <= 5; i++) {
                document.getElementById(`vdImg${i}`).style.backgroundImage = `url('${venue.gallery[i-1]}')`;
            }

            const amenities = ['Bridal Suite Included', 'Groom Quarters', 'In-house Catering Setup', 'Outdoor & Indoor Spaces', 'Ample On-site Parking', 'Dedicated Event Coordinator'];
            document.getElementById('vdAmenities').innerHTML = amenities.map(a => `<li>${checkSvg} ${a}</li>`).join('');

            renderCalendar();
            app.nav('venue-detail');
        },
        saveBudget: () => {
            const inputs = document.querySelectorAll('.budget-actual-input');
            inputs.forEach(input => {
                const index = input.getAttribute('data-index');
                budgetData[index].act = Number(input.value) || 0;
            });
            localStorage.setItem('forever_budget', JSON.stringify(budgetData));
            renderBudget();
            
            const msg = document.getElementById('budgetSaveMsg');
            msg.style.opacity = '1';
            setTimeout(() => msg.style.opacity = '0', 2000);
        },
        toggleTask: (id, isChecked) => {
            const task = checklistData.find(t => t.id === id);
            if(task) task.done = isChecked;
            saveChecklist();
        },
        updateTaskDate: (id, dateVal) => {
            const task = checklistData.find(t => t.id === id);
            if(task) task.date = dateVal;
            saveChecklist();
        }
    };

    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            if(item.getAttribute('data-target')) app.nav(item.getAttribute('data-target'));
        });
    });

    // --- Component Rendering ---
    const renderVenues = () => {
        const grid = document.getElementById('venuesGrid');
        grid.innerHTML = VENUES.map(v => `
            <div class="venue-card">
                <div class="v-img" style="background-image: url('${v.image}');">
                    <span class="v-style">${v.style}</span>
                </div>
                <div class="v-info">
                    <h3 class="v-name">${v.name}</h3>
                    <div class="v-loc">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        ${v.location}
                    </div>
                    <div class="v-meta">
                        <span>Max ${v.capacity} guests</span>
                        <span>$${v.price}/day</span>
                    </div>
                    <div class="v-meta" style="border:none; padding:0; margin-bottom: 24px;">
                        <span class="v-rating">${starSvg} ${v.rating} Verified</span>
                    </div>
                    <button class="btn btn-primary w-100" onclick="app.openVenue('${v.id}')">View Venue</button>
                </div>
            </div>
        `).join('');
    };

    const renderCalendar = () => {
        const grid = document.getElementById('calGrid');
        Array.from(grid.children).forEach(c => {
            if(!c.classList.contains('cal-day-name')) c.remove();
        });

        const date = new Date();
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        document.getElementById('calMonthYear').textContent = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;

        const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
        const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

        for(let i=0; i<firstDay; i++) {
            const blank = document.createElement('div');
            blank.className = 'cal-cell';
            grid.appendChild(blank);
        }

        for(let i=1; i<=daysInMonth; i++) {
            const cell = document.createElement('div');
            const isBooked = (i * 7) % 3 === 0 || i % 5 === 0; // Deterministic calendar layout mock
            cell.className = `cal-cell ${isBooked ? 'booked' : 'available'}`;
            cell.textContent = i;
            grid.appendChild(cell);
        }
    };

    const saveChecklist = () => {
        localStorage.setItem('forever_checklist', JSON.stringify(checklistData));
        renderChecklist();
    };

    const renderChecklist = () => {
        const container = document.getElementById('checklistContainer');
        const categories = [...new Set(checklistData.map(t => t.category))];
        
        let completed = 0;
        let html = '';
        
        categories.forEach(cat => {
            const tasks = checklistData.filter(t => t.category === cat);
            html += `<div class="check-category"><h3>${cat} Planning</h3><ul class="task-list">`;
            tasks.forEach(t => {
                if(t.done) completed++;
                html += `
                    <li class="task-item ${t.done ? 'completed' : ''}">
                        <div class="task-main">
                            <input type="checkbox" class="task-checkbox" ${t.done ? 'checked' : ''} onchange="app.toggleTask(${t.id}, this.checked)">
                            <label class="task-label" onclick="this.previousElementSibling.click()">${t.name}</label>
                        </div>
                        <input type="date" class="task-date" value="${t.date}" onchange="app.updateTaskDate(${t.id}, this.value)">
                    </li>
                `;
            });
            html += `</ul></div>`;
        });
        
        container.innerHTML = html;

        const pct = Math.round((completed / checklistData.length) * 100) || 0;
        document.getElementById('progressPctText').textContent = `${pct}% Complete`;
        document.getElementById('progressBarFill').style.width = `${pct}%`;
    };

    const renderBudget = () => {
        const tbody = document.getElementById('budgetTableBody');
        const legend = document.getElementById('chartLegend');
        const chart = document.getElementById('donutChart');
        
        let estTotal = 0;
        let actTotal = 0;
        let trs = '';
        let legHtml = '';
        
        budgetData.forEach((row, i) => {
            estTotal += row.est;
            actTotal += row.act;
            const diff = row.est - row.act;
            const diffClass = diff >= 0 ? 'diff-pos' : 'diff-neg';
            
            trs += `
                <tr>
                    <td><strong>${row.cat}</strong></td>
                    <td>$${row.est}</td>
                    <td><input type="number" class="budget-input budget-actual-input" data-index="${i}" value="${row.act}"></td>
                    <td class="${diffClass}">$${diff >= 0 ? '' : '-'}$${Math.abs(diff)}</td>
                </tr>
            `;

            legHtml += `
                <div class="legend-row">
                    <div class="leg-left">
                        <span class="swatch" style="background:${row.color}; border:none;"></span>
                        <span>${row.cat}</span>
                    </div>
                    <strong>$${row.act}</strong>
                </div>
            `;
        });

        tbody.innerHTML = trs;
        legend.innerHTML = legHtml;
        
        const overallDiff = estTotal - actTotal;
        document.getElementById('budgetEstTotal').innerHTML = `<strong>$${estTotal}</strong>`;
        document.getElementById('budgetActTotal').innerHTML = `<strong>$${actTotal}</strong>`;
        document.getElementById('budgetDiffTotal').innerHTML = `<strong class="${overallDiff >= 0 ? 'diff-pos' : 'diff-neg'}">${overallDiff >= 0 ? '' : '-'}$${Math.abs(overallDiff)}</strong>`;
        document.getElementById('chartCenterTotal').textContent = `$${actTotal}`;

        chart.innerHTML = '';
        if (actTotal === 0) {
            chart.innerHTML = `<circle cx="18" cy="18" r="15.9155" fill="transparent" stroke="var(--border)" stroke-width="6"></circle>`;
            return;
        }

        let cumPct = 0;
        budgetData.forEach(row => {
            if(row.act > 0) {
                const pct = (row.act / actTotal) * 100;
                const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                circle.setAttribute("cx", "18");
                circle.setAttribute("cy", "18");
                circle.setAttribute("r", "15.9155");
                circle.setAttribute("class", "chart-circle");
                circle.setAttribute("stroke", row.color);
                circle.setAttribute("stroke-dasharray", `${pct} ${100 - pct}`);
                circle.setAttribute("stroke-dashoffset", -cumPct);
                chart.appendChild(circle);
                cumPct += pct;
            }
        });
    };

    const renderVendors = () => {
        const grid = document.getElementById('vendorsGrid');
        const filters = document.querySelectorAll('.filter-btn');
        
        const updateGrid = (filter) => {
            const filtered = filter === 'all' ? VENDORS : VENDORS.filter(v => v.type === filter);
            grid.innerHTML = filtered.map(v => `
                <div class="vendor-card">
                    <div class="vend-type">${v.type}</div>
                    <div class="vend-name">${v.name}</div>
                    <div class="vend-price">Starting at ${v.price}</div>
                    <button class="btn btn-outline w-100" style="border: 1px solid var(--sage); color: var(--sage); background: transparent;">Contact Vendor</button>
                </div>
            `).join('');
        };

        filters.forEach(btn => {
            btn.addEventListener('click', () => {
                filters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                updateGrid(btn.getAttribute('data-filter'));
            });
        });

        updateGrid('all');
    };

    // Form Interactions
    document.getElementById('bookingForm').addEventListener('submit', e => {
        e.preventDefault();
        alert('Your venue booking inquiry has been sent over successfully!');
        e.target.reset();
    });

    // Run Initialization Renders
    renderVenues();
    renderChecklist();
    renderBudget();
    renderVendors();
});