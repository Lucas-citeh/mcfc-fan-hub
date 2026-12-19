// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to header
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(13, 31, 60, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--city-navy)';
        header.style.backdropFilter = 'none';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to cards
document.querySelectorAll('.match-card, .news-card, .player-card, .stat-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Simulate live match time update
const liveMatches = document.querySelectorAll('.match-status.live');
liveMatches.forEach(match => {
    setInterval(() => {
        const text = match.textContent;
        const timeMatch = text.match(/(\d+)/);
        if (timeMatch) {
            let minutes = parseInt(timeMatch[1]);
            if (minutes < 90) {
                minutes++;
                match.textContent = `LIVE ${minutes}'`;
            } else {
                match.textContent = 'FT';
                match.classList.remove('live');
            }
        }
    }, 60000); // Update every minute
});

// Add hover effect sound (optional visual feedback)
document.querySelectorAll('.player-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.borderLeft = '3px solid var(--city-blue)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.borderLeft = 'none';
    });
});

// Player profiles — 2026/27 season
const playerProfiles = {
    'Gianluigi Donnarumma': {
        description: "Italy's no.1 between the sticks. Joined from PSG in summer 2025 and quickly cemented himself as City's first-choice keeper with commanding shot-stopping and presence in the box.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg/330px-Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg',
        stats: { 'Appearances': 0, 'Clean Sheets': 0, 'Saves': 0, 'Goals Conceded': 0 }
    },
    'James Trafford': {
        description: "Completed his £40m move to Leeds United on 7 August 2026 — confirmed by mancity.com and leedsunited.com — making him the most expensive British goalkeeper in history. Made 17 appearances for City after returning from a loan at Burnley, winning the FA Cup and EFL Cup in 2025/26. City retained a 20% sell-on clause and matching rights as part of the deal. Sources: mancity.com ('James Trafford joins Leeds United' — 7 August 2026); leedsunited.com; Sky Sports; ESPN.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Queen_Park_Rangers_v_Burnley_26042025_%2825%29_%28James_Trafford%29.jpg/330px-Queen_Park_Rangers_v_Burnley_26042025_%2825%29_%28James_Trafford%29.jpg',
        stats: { 'Club': 'Leeds United (permanent)', 'Fee': '£40m (rising to £45m)', 'Departed': '7 August 2026', 'City Appearances': 17 }
    },
    'Gerónimo Rulli': {
        description: "Officially joined Manchester City on 12 August 2026 from Olympique de Marseille on a two-year deal (to June 2028, with option for +1 year), wearing No. 28. The 34-year-old Argentine returns to the Etihad having first signed in July 2016, spending the 2016/17 season on loan at Real Sociedad without making a senior City appearance. Won the 2021 UEFA Europa League with Villarreal and the 2022 FIFA World Cup with Argentina. Joins as Gianluigi Donnarumma's deputy following James Trafford's departure to Leeds United. Sources: mancity.com ('City seal signing of Gerónimo Rulli' — 12 Aug 2026).",
        stats: { 'Appearances': 0, 'Clean Sheets': 0, 'Saves': 0, 'Goals Conceded': 0 }
    },
    'Marcus Bettinelli': {
        description: "Experienced third-choice keeper and dressing-room presence. Rarely featured but a steady veteran option.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Marcus_Bettinelli_12-04-2014_1.jpg/330px-Marcus_Bettinelli_12-04-2014_1.jpg',
        stats: { 'Appearances': 0, 'Clean Sheets': 0, 'Saves': 0, 'Goals Conceded': 0 }
    },
    'Pierce Charles': {
        description: "Summer 2026 signing from Sheffield Wednesday for £10m on a five-year deal. The goalkeeper joins City's ranks as long-term depth and will spend the 2026/27 season on loan at QPR in the Championship to gain regular first-team experience. Confirmed via mancity.com.",
        stats: { 'Appearances': 0, 'Clean Sheets': 0, 'Saves': 0, 'Status': 'On loan — QPR' }
    },
    'Ruben Dias': {
        description: "Signed a new four-year deal to June 2030 (confirmed July 2026, ESPN) — committed to the Enzo Maresca era and expected to captain the side. Rock at the heart of City's defence since joining from Benfica in 2020; Premier League Player of the Season in his debut campaign and a cornerstone of six title wins. His partnership with Marc Guehi gives City one of the Premier League's most formidable centre-back pairings.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Portugal_national_football_team_0866_%28R%C3%BAben_Dias%29.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Clean Sheets': 0 }
    },
    'Marc Guehi': {
        description: "January 2026 signing from Crystal Palace. Has slotted seamlessly into the back four and formed a strong partnership with Dias.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Marc_Guehi_December_2018.jpg/330px-Marc_Guehi_December_2018.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Clean Sheets': 0 }
    },
    'Rayan Ait-Nouri': {
        description: "Algerian left-back signed from Wolves last summer. Quick, attacking, and a constant threat down the flank.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Rayan_A%C3%AFt-Nouri_playing_for_Algeria_in_2024.jpg/330px-Rayan_A%C3%AFt-Nouri_playing_for_Algeria_in_2024.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Clean Sheets': 0 }
    },
    'Josko Gvardiol': {
        description: "Versatile Croatian defender comfortable at centre-back or left-back. Strong in duels and increasingly involved in build-up play. Signed a new contract until June 2031 on 15 June 2026 — ending Real Madrid speculation after Fabrizio Romano confirmed the deal as done and Jack Gaughan (Mail Sport) confirmed the renewal.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2611_%28Jo%C5%A1ko_Gvardiol%29.jpg/330px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2611_%28Jo%C5%A1ko_Gvardiol%29.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Clean Sheets': 0 }
    },
    'Abdukodir Khusanov': {
        description: "January 2025 signing from Lens. Aggressive, athletic, and rapidly maturing into a regular starter in his first full season.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Abdukodir_Khusanov_%28cropped%29.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Clean Sheets': 0 }
    },
    'Rico Lewis': {
        description: "Academy graduate who can play full-back or in midfield. Press-resistant and tactically smart beyond his years.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/ManCity20240722-027.jpg/330px-ManCity20240722-027.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Clean Sheets': 0 }
    },
    'Nathan Aké': {
        description: "Left Manchester City on a permanent basis in summer 2026 after six years at the Etihad, joining Fenerbahce for £7m (rising to £8.5m). Won 12 trophies including the Treble (2022/23), four Premier League titles and the Champions League across 177 appearances. Sporting director Hugo Viana described him as 'an outstanding, model professional.'",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Nathan_Ak%C3%A9_2023.jpg/330px-Nathan_Ak%C3%A9_2023.jpg',
        stats: { 'Club': 'Fenerbahce (permanent)', 'Fee': '£7m', 'Departed': '4 July 2026', 'City Appearances': 177 }
    },
    'Rodri': {
        description: "Ballon d'Or winner, World Cup winner, Premier League champion, Champions League winner. DEPARTED (18 Aug 2026): FC Barcelona confirmed the signing on 18 August. Rodri arrived in Barcelona hailing the club's football values and called it 'a tough decision' to leave City. Fee: €76.5m (€60m guaranteed + add-ons). Four-year deal to June 2030 at Camp Nou. He played the full 120 minutes as Spain beat Argentina 1-0 AET in the 2026 World Cup Final, winning the tournament Golden Ball. Seven years at the Etihad; 10+ trophies. Per Fabrizio Romano (HWG 16 Aug 2026); Sky Sports ('Barcelona complete £65.4m signing' — 18 Aug 2026); ClickOnDetroit/AP ('Barcelona confirms signing of Rodri' — 18 Aug 2026).",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/RODRI_-_SWE_vs_ESP_-_UEFA_EURO_2020_QUALIFIERS_-_2019.10.15_%28cropped%29.jpg/330px-RODRI_-_SWE_vs_ESP_-_UEFA_EURO_2020_QUALIFIERS_-_2019.10.15_%28cropped%29.jpg',
        stats: { 'Club': 'FC Barcelona (permanent)', 'Fee': '€76.5m (£65.4m)', 'Departed': '18 August 2026', 'City Appearances': '~296' }
    },
    'Phil Foden': {
        description: "Stockport's finest. Signed a new four-year contract until 2030 in May 2026. Sent off vs Man United (13 Sep) and served a 3-match domestic ban, then underwent appendicitis surgery during the international break. Returned vs Ipswich (17 Oct, 1 goal) and then claimed a stunning hat-trick (34', 65', 76') vs AEK Athens on 20 October — his first goals in all competitions since December 2025, ending a ~10-month drought. Came on as substitute at Villa Park on 24 October. Sources: premierleague.com; Sky Sports; Goal.com.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2613%2C_Phil_Foden.jpg/330px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2613%2C_Phil_Foden.jpg',
        stats: { 'PL Goals': 1, 'All Comps Goals': 4, 'Appearances': 3, 'Assists': 0 }
    },
    'Tijjani Reijnders': {
        description: "Summer 2025 signing from AC Milan. DEPARTED (19 Aug 2026): Manchester City officially sold Reijnders to Al Qadsiah in the Saudi Pro League for €61m (≈£52m). He signed a five-year deal with Brendan Rodgers' side. Made 47 appearances and scored 7 goals in his sole City season; helped win the FA Cup and EFL Cup double. Per Fabrizio Romano (HWG 13 Aug 2026); Yahoo Sports/Washington Post ('Man City sells Reijnders to Saudi club' — 19 Aug 2026); Dailysports ('Official! Man City star makes shock move to Saudi Arabia' — 19 Aug 2026).",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Reijnders_arriva_in_albergo_%28cropped%29.jpg/330px-Reijnders_arriva_in_albergo_%28cropped%29.jpg',
        stats: { 'Club': 'Al Qadsiah (permanent)', 'Fee': '€61m (≈£52m)', 'Departed': '19 August 2026', 'City Appearances': 47 }
    },
    'Mateo Kovacic': {
        description: "Experienced Croatian midfielder. Reliable in possession and a calming influence in tight games.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Chelsea_vs._Arsenal%2C_29_May_2019_18_Kovacic.jpg/330px-Chelsea_vs._Arsenal%2C_29_May_2019_18_Kovacic.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Pass Accuracy': '–' }
    },
    'Matheus Nunes': {
        description: "Versatile Portuguese defender who can operate at right-back or as a wing-back. Athletic, press-resistant, and increasingly trusted in the back four.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Matheus_Nunes_USMNT_v_Portugal_Mar_31_2026-21_%28cropped%29.jpg/330px-Matheus_Nunes_USMNT_v_Portugal_Mar_31_2026-21_%28cropped%29.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Pass Accuracy': '–' }
    },
    'Rayan Cherki': {
        description: "Summer 2025 signing from Lyon. A magical playmaker already essential to Maresca's system — scored his first City brace at Selhurst Park on 28 August 2026, added a precise curler against Sunderland on 20 September, netted the fifth in the 5-1 UCL rout of AEK Athens on 20 October, and pulled one back at Nottingham Forest on 7 November.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Cherki_asse_ol_2425.png/330px-Cherki_asse_ol_2425.png',
        stats: { 'Appearances': 11, 'PL Goals': 5, 'All Comps Goals': 8, 'Assists': 0 }
    },
    "Nico O'Reilly": {
        description: "Breakthrough academy product whose semi-final brace in the FA Cup run made him a fan favourite. Comfortable in midfield or at left-back. Officially signed a new contract with Manchester City in July 2026 — confirmed by mancity.com. INJURY: Suffered a back injury during the warm-up ahead of the Coventry City Premier League fixture on 5 September 2026. Missed four matches while recovering: Porto (UCL), Manchester derby, Carabao Cup vs Norwich and Sunderland (PL). FIT: Named in the England squad for October international fixtures during the break, confirming his return to full fitness and availability for Liverpool at Anfield on 11 October. Sources: RotoWire; sportsdunia.com (5 Sep 2026); fourfourtwo.com (Oct 2026).",
        stats: { 'PL Goals': 0, 'All Comps Goals': 0, 'Appearances': 3, 'Status': 'Resting back during intl break — expected fit vs Fulham (21 Nov)' }
    },
    'Nico Gonzalez': {
        description: "DEPARTED (27 Aug 2026): Joined Newcastle United for £52m (£48m + £4m add-ons). Signed from Porto in January 2025 for £50m, the Spanish midfielder made 59 appearances and scored 4 goals in 18 months at the Etihad. A composed deep-lying playmaker who stepped up admirably during Rodri's long injury absence. His departure — City's fourth senior midfielder to leave this summer after Rodri, Bernardo Silva and Reijnders — paves the way for the Bouaddi and Anderson era in the middle of the park. Sources: mancity.com ('Nico Gonzalez joins Newcastle' — 27 Aug 2026); newcastleunited.com.",
        stats: { 'Club': 'Newcastle United (permanent)', 'Fee': '£52m (£48m + £4m add-ons)', 'Departed': '27 August 2026', 'City Appearances': 59, 'City Goals': 4 }
    },
    'Elliot Anderson': {
        description: "Club-record £116m signing from Nottingham Forest, confirmed July 2026. A box-to-box central midfielder ranked among the Premier League's elite for progressive carries, pressing intensity and late runs into the box. Five-year contract. Returned from England's World Cup semi-final campaign on 16 July. Opened the scoring in City's 5-1 UCL rout of AEK Athens on 20 October — his first goal for the club. Scored his first Premier League goal for City vs Fulham on 21 November — a 57th-minute volley that rescued a 1-1 draw at the Etihad.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Elliot_Anderson_%28cropped%29.jpg/330px-Elliot_Anderson_%28cropped%29.jpg',
        stats: { 'Appearances': 9, 'PL Goals': 1, 'All Comps Goals': 2, 'Assists': 0 }
    },
    'Erling Haaland': {
        description: "Norwegian goal machine and Premier League record-breaker. The fastest player ever to reach 100 PL goals (in just 111 matches). First player in history to score against all 25 Premier League teams he has faced. Netted at the Emirates on 29 November to reach 10 PL goals and 15 in all competitions. Scored his 100th home league goal for City against Leeds on 2 December — his first ever goal against them — moving above Eric Brook as City's second-highest home league scorer of all time. Converted a penalty on 5 December at Brentford for his 12th PL goal of 2026/27. Equalised in the 73rd minute at Camp Nou on 8 December but Raphinha's 78th-minute winner denied City a point. Equalised again on 12 December against Chelsea to make it 1-1 — his 13th PL goal of the season — in a 3-3 draw at the Etihad.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Erling_Haaland_June_2025.jpg/330px-Erling_Haaland_June_2025.jpg',
        stats: { 'PL Goals': 13, 'All Comps Goals': 19, 'Appearances': 18, 'Assists': 0 }
    },
    'Omar Marmoush': {
        description: "DEPARTED (28 Aug 2026): Joined Tottenham Hotspur on a season-long loan with a £60m obligation to buy (£50m guaranteed + £10m add-ons). The Egyptian forward made 61 appearances for City after signing from Eintracht Frankfurt in January 2025, contributing 16 goals and 6 assists across all competitions. He wears No. 22 at Spurs, where he joins former City teammate Savinho. Sources: Sky Sports; Yahoo Sports; Egypt Independent; mancity.com.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/OmarMarmoush.png/330px-OmarMarmoush.png',
        stats: { 'Club': 'Tottenham Hotspur (loan)', 'Obligation to buy': '£60m', 'Departed': '28 August 2026', 'City Appearances': 61, 'City Goals': 16 }
    },
    'Jeremy Doku': {
        description: "Direct, electric Belgian winger. One-on-one nightmare for defenders and a key creative outlet on the left flank. Fabrizio Romano confirmed on 19 June 2026 that City and Doku reached a verbal agreement on a new deal until 2031 — the 24-year-old declined interest from numerous clubs to prioritise the Etihad. Official announcement pending finalisation of admin and legal details. Returned from a calf injury (sustained in the Community Shield, 16 Aug) as a second-half substitute in the 75th minute of the 5-3 win over Sunderland on 20 September — his return contributed to the build-up for Haaland's 81st-minute clincher. Sources: mancity.com (team news — 20 Sep 2026); esteemedkompany.com (23 Sep 2026).",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/J%C3%A9r%C3%A9my_Doku_USMNT_v_Belgium_Mar_28_2026-27_%28cropped%29.jpg/330px-J%C3%A9r%C3%A9my_Doku_USMNT_v_Belgium_Mar_28_2026-27_%28cropped%29.jpg',
        stats: { 'PL Goals': 1, 'All Comps Goals': 1, 'Appearances': 2, 'Assists': 0 }
    },
    'Savinho': {
        description: "DEPARTED (25 Aug 2026): Tottenham Hotspur confirmed the signing of Savinho in a club-record £85m deal (£75m + £10m add-ons) on 25 August 2026 — just 27 days after the Brazilian winger had signed a new six-year contract at the Etihad on 29 July. City accepted an irresistible offer as Spurs pushed summer spending past £400m. Sources: Washington Post/AP; Sky Sports; Al Jazeera ('Tottenham sign Brazilian winger Savinho from Manchester City' — 25 Aug 2026); ESPN.",
        stats: { 'Club': 'Tottenham Hotspur (permanent)', 'Fee': '£85m (£75m + £10m add-ons)', 'Departed': '25 August 2026', 'Previous Contract': 'New 6yr deal signed 29 Jul, sold 27 days later' }
    },
    'Antoine Semenyo': {
        description: "Ghanaian flyer who joined from Bournemouth in January 2026 and hit the ground running. Scored the winner in the FA Cup Final. Doubled up against Sunderland on 20 September 2026 to open his 2026/27 account. INJURY: Suffered a knee injury (collateral damage around the knee, no major ligament rupture) in the 3-2 win over Ipswich Town on 17 October 2026. RETURNED: Started and completed 90 minutes at Brentford on 5 December, confirming full fitness after his seven-week absence. Sources: PA Media/DPA (Qatar Tribune — 19 Oct 2026); Reuters via ARY News; Sports Mole; mancity.com (confirmed XI — 5 Dec 2026).",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Antoine_Semenyo_2026.png/330px-Antoine_Semenyo_2026.png',
        stats: { 'PL Goals': 2, 'All Comps Goals': 2, 'Appearances': 7, 'Status': 'Available' }
    },
    'Pep Guardiola': {
        description: "Manager of Manchester City 2016–2026. Tactical innovator, six-time Premier League winner, Champions League winner (2023), and one of the most decorated managers in football history. Departed after 593 games following the 2025/26 season.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2797_%28cropped%29.jpg/330px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2797_%28cropped%29.jpg',
        stats: { 'Games': 593, 'Wins': 305, 'PL Titles': 6, 'Major Trophies': 20 }
    },
    'Enzo Maresca': {
        description: "Appointed Manchester City head coach on 26 May 2026 on a three-year deal. Served as Guardiola's assistant during the 2022/23 treble-winning season before managing Leicester City (Championship title) and Chelsea. Returns to the Etihad to lead a new era.",
        stats: { 'Role': 'Head Coach', 'Contract': 'Until 2029', 'Nationality': 'Italian', 'Previous Club': 'Chelsea' }
    },
    'Jack Grealish': {
        description: "Rejoined Everton on a season-long loan from Manchester City on 1 September 2026. The England forward impressed during a first spell at Goodison Park — scoring 2 goals and adding 6 assists across 20 Premier League appearances before a January stress fracture curtailed his season. The loan move gives him an opportunity to rediscover full match fitness ahead of a permanent decision in January 2027. Sources: ESPN; Yahoo Sports; OneFootball.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/ManCity20240722-017_%28cropped%29.jpg/330px-ManCity20240722-017_%28cropped%29.jpg',
        stats: { 'Status': 'On loan — Everton', 'Departed': '1 September 2026', 'Loan expires': 'June 2027' }
    },
    'Manuel Akanji': {
        description: "Left Manchester City on a permanent basis in summer 2026 when Inter Milan triggered their mandatory €15m purchase option after winning Serie A.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2792_%28Manuel_Akanji%29.jpg/330px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2792_%28Manuel_Akanji%29.jpg',
        stats: { 'Club': 'Inter Milan (permanent)', 'Departed': 'Summer 2026' }
    },
    'Vitor Reis': {
        description: "Brazilian centre-back who returned from a successful 31-appearance La Liga season on loan at Girona and has been reintegrated into Enzo Maresca's first-team squad for 2026/27. Signed from Palmeiras in January 2025, the 20-year-old is regarded as one of the highest-ceiling young defenders in City's system and is targeting a regular role at the Etihad.",
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Vitor-Reis-Palmeiras-Sao-Paulo-ago24-2_%28cropped%29.jpg/330px-Vitor-Reis-Palmeiras-Sao-Paulo-ago24-2_%28cropped%29.jpg',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Clean Sheets': 0 }
    },
    'Mathys Detourbet': {
        description: "19-year-old French left winger signed from CFG sister club Troyes on 27 June 2026 for €25m. Scored three goals as Troyes won Ligue 2 and secured promotion. On loan at Monaco for 2026/27 to develop at the top level before joining City's first team.",
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Status': 'On loan — Monaco' }
    },
    'Jeremy Monga': {
        description: "17-year-old English winger signed from Leicester City on 11 July 2026 for £10m (rising to £12.5m with add-ons) on a five-year deal to 2031. City beat Arsenal to his signature. Broke into Leicester's Championship first team in 2025/26, making 27 appearances. Stays in the first-team environment at the Etihad rather than going out on loan.",
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0, 'Status': 'New signing — 2026/27' }
    },
    'Ayyoub Bouaddi': {
        description: "Signed from Lille on 25 August 2026 for €100m (≈£86m), becoming the most expensive teenage signing in Premier League history. The 18-year-old Moroccan central midfielder impressed on the world stage during Morocco's 2026 World Cup campaign and arrives at the Etihad as the long-term successor to Ballon d'Or winner Rodri. Six-year contract to June 2031. Scored his first City goal — a 67th-minute equaliser in the 2-2 UCL draw against Napoli on 24 November 2026. Fabrizio Romano issued 'Here We Go' on 23 August; confirmed via mancity.com Inside City 524: 'New signing and new deals.' Sources: Fabrizio Romano (HWG — 23 Aug 2026); Sky Sports; Goal.com; Morocco World News.",
        stats: { 'Appearances': 6, 'Goals': 1, 'Assists': 0, 'Status': 'New signing — 2026/27' }
    },
    'Allan Elias': {
        description: "22-year-old Brazilian right winger signed from Palmeiras on 31 August 2026 for €40m (≈£32m) on a five-year contract to June 2031. Wears No. 37. Made 96 first-team appearances for Palmeiras before his move, earning a reputation as one of South America's most exciting young wingers. Director of Football Hugo Viana: \"Allan is a really exciting player, and we think he will be a big addition to the squad.\" Sources: mancity.com ('City seal signing of winger Allan Elias' — 31 Aug 2026); ESPN; Al Jazeera.",
        stats: { 'Appearances': 0, 'PL Goals': 0, 'All Comps Goals': 0, 'Assists': 0 }
    },
    'Enzo Fernández': {
        description: "Argentine World Cup winner signed from Chelsea in a joint British-record £125m deal on 1 September 2026, equalling Liverpool's fee for Alexander Isak. Wears No. 17 — the shirt made famous by Kevin De Bruyne during his decade at the Etihad. A dynamic central midfielder who excels at progressing the ball, pressing, and arriving late into the box. Scored his first City PL goal against Sunderland (20 Sep), his first UCL goal at RB Leipzig (4 Nov), his second PL goal at Arsenal (29 Nov), and his third PL goal vs Leeds on 2 December — finishing from Doku's cross to open City's first win in six league games. Five-year contract to June 2031. Sources: mancity.com; ESPN; Sky Sports.",
        stats: { 'Appearances': 8, 'PL Goals': 3, 'All Comps Goals': 4, 'Assists': 0 }
    },
    'Iliman Ndiaye': {
        description: "Senegal international winger signed from Everton for £65m on 1 September 2026. Wears No. 7. The 26-year-old is equally effective on either flank and was one of the Premier League's standout performers across two seasons at Goodison Park. City moved quickly after Tottenham's pursuit collapsed. \"My heart was set on joining City,\" Ndiaye told mancity.com. Came off the bench against Chelsea on 12 December and scored his first Premier League goal for City in the 62nd minute to put City 2-1 up in a 3-3 draw at the Etihad. Five-year contract. Sources: mancity.com ('Ndiaye signs for City'; 'Ndiaye: My heart was set on joining City' — 1 Sep 2026); ESPN; Sky Sports; Washington Times.",
        stats: { 'Appearances': 9, 'PL Goals': 1, 'All Comps Goals': 1, 'Assists': 0 }
    }
};

// Player modal interactions
const modal = document.getElementById('player-modal');
const modalPhoto = document.getElementById('player-modal-photo');
const modalInitials = document.getElementById('player-modal-initials');
const modalNumber = document.getElementById('player-modal-number');
const modalName = document.getElementById('player-modal-name');
const modalMeta = document.getElementById('player-modal-meta');
const modalDescription = document.getElementById('player-modal-description');
const modalStats = document.getElementById('player-modal-stats');
const modalOverlay = modal.querySelector('.player-modal-overlay');
const modalClose = modal.querySelector('.player-modal-close');

function getInitials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('');
}

function openPlayerModal(card) {
    const nameEl = card.querySelector('.player-info h4');
    const metaEl = card.querySelector('.player-info p');
    const numberEl = card.querySelector('.player-number');
    if (!nameEl) return;

    // Strip captain marker etc.
    const rawName = nameEl.textContent.replace(/\s*\(C\)\s*/i, '').trim();
    const profile = playerProfiles[rawName];

    modalNumber.textContent = numberEl ? numberEl.textContent.trim() : '';
    modalName.textContent = rawName;
    modalMeta.textContent = metaEl ? metaEl.textContent.trim() : '';

    modalInitials.textContent = getInitials(rawName);
    if (profile && profile.photo) {
        modalPhoto.onerror = () => { modalPhoto.hidden = true; };
        modalPhoto.src = profile.photo;
        modalPhoto.alt = rawName;
        modalPhoto.hidden = false;
    } else {
        modalPhoto.hidden = true;
        modalPhoto.removeAttribute('src');
    }

    if (profile) {
        modalDescription.textContent = profile.description;
        modalStats.innerHTML = Object.entries(profile.stats).map(([label, value]) => `
            <div class="player-modal-stat">
                <span class="player-modal-stat-label">${label}</span>
                <span class="player-modal-stat-value">${value}</span>
            </div>
        `).join('');
    } else {
        modalDescription.textContent = 'Profile coming soon.';
        modalStats.innerHTML = '';
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closePlayerModal() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

document.querySelectorAll('.player-card').forEach(card => {
    card.addEventListener('click', () => openPlayerModal(card));
});

modalOverlay.addEventListener('click', closePlayerModal);
modalClose.addEventListener('click', closePlayerModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closePlayerModal();
    }
});

// Match profiles — predictions, lineups, and results
const matchProfiles = {
    'palace-h': {
        competition: 'Premier League',
        title: 'Manchester City 3-0 Crystal Palace',
        meta: 'Etihad Stadium · Tue 13 May 2026 · FT',
        result: {
            home: 3, away: 0,
            scorers: 'Semenyo 32\', Marmoush 40\', Savinho 84\''
        },
        lineup: [
            { pos: 'GK', name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Ait-Nouri' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'MID', name: 'Bernardo Silva' },
            { pos: 'DEF', name: 'Matheus Nunes' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Savinho' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Marmoush' }
        ],
        subs: [
            { minute: 58, name: 'Doku' },
            { minute: 80, name: 'Cherki' },
            { minute: 80, name: 'Kovacic' },
            { minute: 85, name: 'Stones' }
        ],
        notes: 'Haaland rested as an unused substitute ahead of the FA Cup Final.'
    },
    'fa-cup-final': {
        competition: 'FA Cup Final',
        title: 'Manchester City 1-0 Chelsea',
        meta: 'Wembley Stadium · Sat 16 May 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 0,
            scorers: "Semenyo 72'"
        },
        lineup: [
            { pos: 'GK', name: 'Trafford' },
            { pos: 'DEF', name: 'Matheus Nunes' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: "Nico O'Reilly" },
            { pos: 'MID', name: 'Rodri' },
            { pos: 'MID', name: 'Bernardo Silva (C)' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Marmoush' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 45, name: 'Cherki', on: 'Marmoush' },
            { minute: 64, name: 'Kovacic', on: 'Rodri' }
        ],
        notes: "Semenyo's stunning back-heel from a Haaland cutback won City the FA Cup and sealed the domestic double."
    },
    'bournemouth-a': {
        competition: 'Premier League',
        title: 'Bournemouth 1 - 1 Manchester City',
        meta: 'Vitality Stadium · Tue 19 May 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1,
            away: 1,
            scorers: "Kroupi 39' (BOU), Haaland 90+5' (MCI)"
        },
        prediction: { city: 45.3, draw: 24.8, opp: 29.9, source: 'Opta supercomputer' },
        lineup: [
            { pos: 'GK', name: 'Donnarumma' },
            { pos: 'DEF', name: 'Matheus Nunes' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: "O'Reilly" },
            { pos: 'MID', name: 'Rodri' },
            { pos: 'MID', name: 'Kovacic' },
            { pos: 'MID', name: 'Bernardo Silva (C)' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Haaland' },
            { pos: 'FWD', name: 'Doku' }
        ],
        subs: [
            { minute: 56, name: 'Foden', on: 'Kovacic' },
            { minute: 56, name: 'Savinho', on: 'Semenyo' },
            { minute: 56, name: 'Cherki', on: 'Bernardo Silva' },
            { minute: 76, name: 'Marmoush', on: 'Doku' }
        ],
        notes: "Haaland's 90+5 equaliser couldn't save City's title — Arsenal confirmed as Premier League champions after City were held to a 1-1 draw at the Vitality."
    },
    'villa-h': {
        competition: 'Premier League',
        title: 'Manchester City 1-2 Aston Villa',
        meta: 'Etihad Stadium · Sun 24 May 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 2,
            scorers: "Semenyo 23' (MCI); Watkins 47', 61' (AVL)"
        },
        lineup: [
            { pos: 'GK', name: 'Trafford' },
            { pos: 'DEF', name: 'Lewis' },
            { pos: 'DEF', name: 'Stones' },
            { pos: 'DEF', name: 'Dias' },
            { pos: 'DEF', name: 'Aké' },
            { pos: 'MID', name: 'Bernardo Silva (C)' },
            { pos: 'MID', name: 'Nico Gonzalez' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Reijnders' },
            { pos: 'FWD', name: 'Savinho' },
            { pos: 'FWD', name: 'Foden' }
        ],
        subs: [
            { minute: 58, name: 'Cherki', on: 'Semenyo' },
            { minute: 59, name: 'Kovacic', on: 'Bernardo Silva' },
            { minute: 77, name: 'Gvardiol', on: 'Stones' },
            { minute: 77, name: 'Ait-Nouri', on: 'Aké' },
            { minute: 77, name: 'Doku', on: 'Reijnders' }
        ],
        notes: "Guardiola's 593rd and final match in charge. Semenyo's 23rd-minute volley gave City the lead but Watkins struck twice (47', 61') to seal a Villa win. Bernardo Silva was subbed off at 59' to a guard of honour; Stones followed at 77' alongside a triple substitution. Haaland did not feature. City finish 2nd (78 pts) as FA Cup and EFL Cup winners."
    },
    'inter-preseason-2627': {
        competition: 'Pre-Season Friendly',
        title: 'Manchester City 1-1 Inter Milan (Inter win pens)',
        meta: 'Kai Tak Sports Park, Hong Kong · Sat 1 Aug 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 1,
            scorers: "Mubama 14' (MCI); Pavard 20' (INT)"
        },
        lineup: [
            { pos: 'GK', name: 'Donnarumma' },
            { pos: 'DEF', name: 'Lewis' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Kovacic' },
            { pos: 'MID', name: 'Reijnders' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Savinho' },
            { pos: 'FWD', name: 'Mubama' }
        ],
        notes: "Enzo Maresca's first game as Manchester City head coach. Divin Mubama fired City ahead in the 14th minute from Antoine Semenyo's precise square ball after a driving run down the left. Benjamin Pavard equalised for Inter in the 20th minute. Inter Milan won the penalty shootout to claim the Asahi Super Dry Trophy. Semenyo was City's standout performer with an 8/10 rating across multiple assessments. Attendance: 42,286 at Kai Tak Sports Park. Sources: mancity.com match report; Yahoo Sports; football-italia.net."
    },
    'kleague-preseason-2627': {
        competition: 'Pre-Season Friendly',
        title: 'K League All-Stars 1-3 Manchester City',
        meta: 'Seoul World Cup Stadium, Seoul · Wed 5 Aug 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 3,
            scorers: "Ait-Nouri (MCI); Reijnders (MCI); Mubama (MCI); Kim Dae Won (KLA) — all before 23'"
        },
        lineup: [
            { pos: 'GK', name: 'Donnarumma' },
            { pos: 'DEF', name: 'Lewis' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'DEF', name: 'Ait-Nouri' },
            { pos: 'MID', name: 'Kovacic' },
            { pos: 'MID', name: 'Reijnders' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Savinho' },
            { pos: 'FWD', name: 'Mubama' }
        ],
        notes: "Maresca's City recorded their first win of pre-season with a dominant 3-1 victory in Seoul. Rayan Ait-Nouri opened the scoring after a cross from Reijnders eventually found him, before Semenyo delivered a trademark backheel assist for Reijnders to fire home City's second. Divin Mubama completed the scoring, following up a parried effort to chip over goalkeeper Song Bum Keun. All four goals came in a breathtaking opening 23-minute spell. Antoine Semenyo and Tijjani Reijnders were City's standout performers, per Sky Sports. Sources: mancity.com (brief highlights); Sky Sports match report (5 Aug 2026)."
    },
    'atletico-preseason-2627': {
        competition: 'Pre-Season Friendly',
        title: 'Atlético Madrid 2-1 Manchester City',
        meta: 'Seoul World Cup Stadium, Seoul · Sun 9 Aug 2026 · FT',
        result: {
            home: 2, away: 1,
            scorers: "Depay 66', Carrasco 74' (ATL); Dias 85' (MCI)"
        },
        lineup: [],
        notes: "City's final pre-season fixture before the Community Shield ended in a 2-1 defeat at Seoul World Cup Stadium. Memphis Depay gave Atlético the lead in the 66th minute with a powerful strike from the edge of the box. Yannick Carrasco doubled Atlético's advantage with a low finish in the 74th minute before Ruben Dias pulled one back for City in the 85th minute. Sources: Soccerway; Flashscore ('Man City beaten by Atletico Madrid in intense Seoul friendly' — 9 Aug 2026)."
    },
    'community-shield-2026': {
        competition: 'FA Community Shield',
        title: 'Manchester City 0-3 Arsenal',
        meta: 'Principality Stadium, Cardiff · Sun 16 Aug 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 0, away: 3,
            scorers: "Calafiori 1' (ARS — 24 sec, fastest-ever Community Shield goal); Havertz 28' (ARS); Odegaard 48' (ARS)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'DEF', name: "O'Reilly" },
            { pos: 'MID', name: 'Kovacic' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 46, name: 'Grealish', on: 'Doku' },
            { minute: 53, name: 'Marmoush', on: 'Haaland' },
            { minute: 54, name: 'Guehi', on: "O'Reilly" },
            { minute: 55, name: 'Cherki', on: 'Foden' },
            { minute: 55, name: 'Lewis', on: 'Anderson' },
            { minute: 60, name: 'Nico Gonzalez', on: 'Kovacic' }
        ],
        notes: "Arsenal 3-0 Manchester City. Riccardo Calafiori scored the fastest goal in Community Shield history after just 24 seconds — meeting Myles Lewis-Skelly's pass on the edge of the area to slot into the bottom left corner. Kai Havertz headed home a second at 28' and player-of-the-match Martin Ødegaard rolled into an empty net 3 minutes after the restart (48') to complete a dominant Arsenal display. Maresca made six second-half substitutions managing the minutes of World Cup returnees; exact minutes for Cherki (on for Foden), Lewis (on for Anderson) and Nico Gonzalez (on for Kovacic) are approximate. Rodri (post-surgery rehab, transfer pending) and Reijnders (Al Qadsiah deal agreed) both absent. Sources: ESPN; VAVEL USA; 101greatgoals; Sportskeeda; Football Today; ManCity on X (confirmed XI)."
    },
    'bournemouth-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 2-1 Bournemouth',
        meta: 'Etihad Stadium · Sun 23 Aug 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 2, away: 1,
            scorers: "Guehi 84', Gvardiol 90+2' (MCI); Tavernier 26' (BOU)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Lewis' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: "O'Reilly" },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Haaland' },
            { pos: 'FWD', name: 'Foden' }
        ],
        subs: [
            { minute: 63, name: 'Kovacic', on: 'Anderson' },
            { minute: 63, name: 'Cherki', on: "O'Reilly" },
            { minute: 82, name: 'Grealish', on: 'Foden' }
        ],
        notes: "Maresca's first Premier League win as City boss. Tavernier put Bournemouth ahead in the 26th minute and City trailed at half-time. A double substitution at 63' — Kovacic for Anderson, Cherki for O'Reilly — changed the game. Cherki provided the corner from which Guehi headed home in the 84th minute, then threaded the pass for Gvardiol to poke in the winner in the 90+2nd minute. Gvardiol's finish was initially ruled offside before VAR confirmed it was onside. Doku absent through injury. Sources: NBC Sports; Sky Sports; ESPN; TSN; Washington Post; mancity.com."
    },
    'palace-a-2627': {
        competition: 'Premier League',
        title: 'Crystal Palace 1-4 Manchester City',
        meta: 'Selhurst Park · Fri 28 Aug 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 4,
            scorers: "Haaland 17', 84' (MCI); Cherki 54', 59' (MCI); OG 56' (Donnarumma off Yeremy Pino FK) (CPL)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'DEF', name: "O'Reilly" },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Guehi' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 75, name: 'Kovacic', on: 'Gvardiol' },
            { minute: 82, name: 'McAidoo', on: 'Cherki' },
            { minute: 82, name: 'Bouaddi', on: 'Anderson' }
        ],
        notes: "City deployed a 4-2-3-1: Donnarumma; Khusanov, Dias (C), Gvardiol, O'Reilly; Anderson, Guehi; Foden, Cherki, Semenyo; Haaland. Rayan Cherki scored his first City brace — a 54' dazzling footwork finish and a clinical 59' strike with his weaker right foot from outside the box. Haaland headed in Foden's delivery in the 17th minute and thumped a left-footed strike at the near post in the 84th. Yeremy Pino's 56th-minute free kick struck the crossbar, bounced off Donnarumma and crossed the line for Crystal Palace's consolation — City were 2-0 up when it went in. Phil Foden contributed two assists. Maresca's side are perfect after two PL games — six points, six goals scored, two conceded. Sources: ESPN; Al Jazeera; NBC Sports; Sky Sports; FOX Sports; VAVEL."
    },
    'coventry-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 1-0 Coventry City',
        meta: 'Etihad Stadium · Sat 5 Sep 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 0,
            scorers: "Haaland 26' (MCI)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Semenyo' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'MID', name: 'Ndiaye' },
            { pos: 'MID', name: 'Cherki' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 65, name: 'Foden', on: 'Cherki' },
            { minute: 75, name: 'Bouaddi', on: 'Fernández' }
        ],
        notes: "4-1-4-1: Donnarumma; Khusanov, Dias (C), Guéhi, Gvardiol; Anderson; Semenyo, Fernández, Ndiaye, Cherki; Haaland. Erling Haaland's 26th-minute header from Antoine Semenyo's right-wing cross was the only goal as City made it nine points from nine. Enzo Fernández and Iliman Ndiaye both impressed on their competitive City debuts — Fernández was directly involved in the build-up to Haaland's goal. Gianluigi Donnarumma made two outstanding second-half saves to preserve the clean sheet. Foden replaced Cherki (65') and Bouaddi replaced Fernández (75'). Jeremy Doku (calf) remained absent. Sources: mancity.com ('Ndiaye and Fernández make debuts as City continue winning start' — 5 Sep 2026); Sky Sports ('Man City 1-0 Coventry' — 5 Sep 2026); ESPN; Yahoo Sports."
    },
    'porto-a-ucl-2627': {
        competition: 'UEFA Champions League',
        title: 'FC Porto 0-2 Manchester City',
        meta: 'Estádio do Dragão, Porto · Tue 8 Sep 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 0, away: 2,
            scorers: "Haaland 47' (MCI); Haaland 90+2' (MCI — Ait-Nouri cutback)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 62, name: 'Ndiaye' },
            { minute: 76, name: 'Ait-Nouri' },
            { minute: 76, name: 'Kovacic' }
        ],
        notes: "Enzo Maresca's first Champions League win as City head coach. Haaland opened the scoring in the 47th minute, heading in from Enzo Fernández's cross. He sealed the win in stoppage time (90+2') with a right-footed finish from Rait-Nouri's cutback — City were the first side to win at the Estádio do Dragão in 2026. Ayyoub Bouaddi impressed in his first UCL start at 18 years old. Guehi started, Fernández started (neither O'Reilly — back — nor Anderson). Sources: Sky Sports ('FC Porto 0-2 Man City' — 8 Sep 2026); mancity.com ('Bouaddi: Patience was key to beating Porto' — 8 Sep 2026; team news — 8 Sep 2026); VAVEL USA; Yahoo Sports confirmed lineups."
    },
    'norwich-h-efl-2627': {
        competition: 'Carabao Cup — Round 3',
        title: 'Manchester City 5-0 Norwich City',
        meta: 'Etihad Stadium · Thu 17 Sep 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 5, away: 0,
            scorers: "Samba 29', Cherki 32', Elias 48', Samba 54', McAidoo 90'"
        },
        lineup: [
            { pos: 'GK',  name: 'Rulli' },
            { pos: 'DEF', name: 'Lewis' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Vitor Reis' },
            { pos: 'DEF', name: 'Ait-Nouri' },
            { pos: 'MID', name: "O'Reilly" },
            { pos: 'MID', name: 'Kovacic' },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Cherki' },
            { pos: 'FWD', name: 'Samba' },
            { pos: 'FWD', name: 'Elias' }
        ],
        subs: [
            { name: 'McAidoo' }
        ],
        notes: "Holders City eased into the Carabao Cup fourth round with a commanding 5-0 victory. Seventeen-year-old academy graduate Floyd Samba — son of former Blackburn centre-back Christopher Samba — scored twice on his senior debut: a 29th-minute header from Elias's cross and a curled second in the 54th minute (\"mind-blowing,\" he told mancity.com). Cherki made it 2-0 in the 32nd minute, assisted by Bouaddi; Elias marked his first City start with a 48th-minute goal, driving a low shot into the bottom corner; McAidoo sealed it in the 90th minute, assisted by O'Reilly. Haaland rested; Foden suspended (red card vs Man Utd, 13 Sep). Sources: ESPN ('Man City 5-0 Norwich' — 17 Sep 2026); Sky Sports match report; mancity.com ('Debut delight for Samba and Allan as City power past Norwich' — 17 Sep 2026); VAVEL USA; Yardbarker ('A night for the substitutes'); AP/Daily Gazette."
    },
    'sunderland-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 5-3 Sunderland',
        meta: 'Etihad Stadium · Sun 20 Sep 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 5, away: 3,
            scorers: "Fernández 9', Cherki 29', Semenyo 43', 57', Haaland 81' (MCI); Brobbey 12', 33', 59' (SUN)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 75, name: 'Doku' }
        ],
        notes: "Premier League Matchday 5. Phil Foden (suspended — 2nd of 3-match ban) absent. Brian Brobbey scored a hat-trick for Sunderland (12', 33', 59') in a losing cause. Enzo Fernández opened the scoring in the 9th minute with his first City PL goal; Cherki restored the lead with a precise curler in the 29th minute; Antoine Semenyo scored twice (43', 57') as City moved 4-2 ahead; Haaland sealed it with a late 81st-minute strike to become the first player to score against all 25 Premier League teams he has faced — the goal set up by Doku's direct run and pass (Doku came on at 75' for his first appearance since the Community Shield after recovering from a calf injury). City head into the international break 3 points clear at the top with 15 points from five games (GD +8). Foden's suspension extends to Liverpool at Anfield (PL, 11 Oct — third and final match of his ban). Sources: ESPN; Sky Sports ('Man City 5-3 Sunderland — Maresca's side stay top after chaotic eight-goal thriller'); 101greatgoals.com; mancity.com ('City 5-3 Sunderland: Two-minute highlights' — 20 Sep 2026; team news — 20 Sep 2026)."
    },
    'liverpool-a-2627': {
        competition: 'Premier League',
        title: 'Liverpool 0-3 Manchester City',
        meta: 'Anfield · Sun 11 Oct 2026 · FT',
        lineupConfirmed: false,
        result: {
            home: 0, away: 3,
            scorers: "Haaland 65', Doku 68' (Anderson), Cherki 78' (Gvardiol) (MCI); Gravenberch RED 62' (LIV)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Fernández' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { name: 'Doku', on: 'Semenyo' }
        ],
        notes: "Premier League Matchday 6 — City's first match since the guilty verdict (29 Sep). Ryan Gravenberch was sent off just after the hour mark for a second bookable offence, opening the game. Haaland struck first (65'), then Doku, introduced as a substitute and assisted by Elliot Anderson, made it 2-0 two minutes later (68'). Cherki sealed it in the 78th minute, finishing from Gvardiol's pass. Phil Foden was absent (suspended — 3rd match of ban + appendicitis recovery). Liverpool's first defeat of the 2026/27 season. City move to 18 points from 6 games (W6 D0 L0), six points clear at the top. Pre-match Opta: Liverpool 43%, Draw 26.7%, City 30.3%. Sources: ESPN; NBC Sports; Sky Sports; liverpoolfc.com; FotMob (11 Oct 2026)."
    },
    'psg-h-ucl-2627': {
        competition: 'UEFA Champions League — MD2',
        title: 'Manchester City 2-4 Paris Saint-Germain',
        meta: 'Etihad Stadium · Wed 14 Oct 2026 · FT',
        lineupConfirmed: false,
        result: {
            home: 2, away: 4,
            scorers: "Haaland 53', 75' (MCI); Doué 13', Dembélé 15', Vitinha 32', Akliouche 62' (PSG)"
        },
        lineup: [],
        notes: "UCL League Phase Matchday 2. PSG, the defending champions, led 3-0 at half-time through Désiré Doué (13'), Ousmane Dembélé (15') and Vitinha (32'). Erling Haaland pulled two back in the second half (53', 75') but Maghnes Akliouche settled the tie at 62'. City's first Champions League defeat of the season. UCL record now: P2 W1 D0 L1. The match was also Pep Guardiola's return to the Etihad Stadium as PSG manager. Sources: ESPN ('Man City 2-4 PSG' — 14 Oct 2026); Al Jazeera ('PSG beat Man City 4-2 in Champions League thriller' — 14 Oct 2026); Sofascore (confirmed final score 2-4); theanalyst.com stats."
    },
    'ipswich-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 3-2 Ipswich Town',
        meta: 'Etihad Stadium · Sat 17 Oct 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 3, away: 2,
            scorers: "Foden 19', Haaland 34', 69' (MCI); Maeda 21', Flemming 90' pen (IPS)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: "O'Reilly" },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Kovacic' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { name: 'Semenyo' }
        ],
        notes: "Matchday 7. Maresca became the first manager to win his first seven Premier League games. Haaland had a third goal ruled out by VAR in the 85th minute. Foden returned after suspension. Haaland and Semenyo left with injury concerns post-match. Sources: Sky Sports; mancity.com (17 Oct 2026)."
    },
    'united-a-2627': {
        competition: 'Premier League',
        title: 'Manchester United 0-1 Manchester City',
        meta: 'Old Trafford · Sun 13 Sep 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 0, away: 1,
            scorers: "Haaland 60' (MCI) — VAR confirmed onside; Foden RED 23' (MCI)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        notes: "Matchday 4 — 199th Manchester derby. Phil Foden was sent off in the 23rd minute for a kick on United captain Bruno Fernandes (studs up to the stomach); referee Michael Oliver issued a straight red card confirmed by VAR. City reorganised into a 4-4-1 with 10 men for 67 minutes. Elliot Anderson was the standout performer — Premier League Player of the Match with 76 touches, the most of any player on the pitch. Haaland scored in the 60th minute; Enzo Fernández was initially flagged offside but VAR confirmed he was not actively interfering with play and the goal stood, triggering huge controversy from United's end. Donnarumma produced a match-winning late save to deny Bryan Mbeumo. United hit the woodwork through Rashford (first half) and Mainoo (second half) but could not find an equaliser. City top the Premier League on 12 points — 4W 0D 0L. Foden's 3-match suspension: misses Norwich (EFL Cup, 17 Sep), Sunderland (PL, 20 Sep), Liverpool at Anfield (PL, 11 Oct). Sources: Yahoo Sports; Sports Mole; NBC Sports; ESPN; VAVEL USA; Al Jazeera (13 Sep 2026)."
    },
    'aek-h-ucl-2627': {
        competition: 'UEFA Champions League — MD3',
        title: 'Manchester City 5-1 AEK Athens',
        meta: 'Etihad Stadium · Tue 20 Oct 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 5, away: 1,
            scorers: "Anderson 12', Foden 34', 65', 76' (MCI); Pilios 52' (AEK); Cherki 57' (MCI)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Lewis' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'FWD', name: 'Elias' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Samba' }
        ],
        subs: [
            { name: 'Haaland' }
        ],
        notes: "UCL League Phase Matchday 3 — City's emphatic bounce-back after the PSG defeat. Semenyo (knee injury, confirmed out 8 weeks) and a cautious Haaland (ankle) both started on the bench; Allan Elias and Floyd Samba made their first UCL starts. Elliot Anderson opened the scoring in the 12th minute. Phil Foden completed a hat-trick (34', 65', 76') — his first goals in all competitions since December 2025, ending a ~10-month drought. Rayan Cherki added a fifth in the 57th minute. AEK's Stavros Pilios pulled one back in the 52nd minute. City's UCL record: P3 W2 D0 L1. Sources: mancity.com (confirmed XI — 20 Oct 2026); ESPN; Sky Sports ('Foden hat-trick seals 5-1 win' — 20 Oct 2026); Goal.com ('Phil Foden hat-trick ends 10-month goal drought' — 20 Oct 2026); Oddschecker (confirmed lineups — 20 Oct 2026)."
    },
    'villa-a-2627': {
        competition: 'Premier League',
        title: 'Aston Villa 2-1 Manchester City',
        meta: 'Villa Park, Birmingham · Sat 24 Oct 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 2, away: 1,
            scorers: "Jackson 6', 60' (AVL); Haaland 52' (MCI)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { name: 'Foden' },
            { name: 'Lewis' }
        ],
        notes: "Matchday 8. City's first Premier League defeat of the season. Nicolas Jackson scored twice for Villa (6', 60'); Haaland replied with a header (52') assisted by Ndiaye's cross. Villa goalkeeper Zion Suzuki was outstanding, tipping Gvardiol's effort on to the bar. City started without the injured Semenyo. Sources: mancity.com ('City slip to first Premier League loss of the season at Villa' — 24 Oct 2026); Sky Sports ('Aston Villa 2-1 Man City: Nicolas Jackson scores both Villa goals as Enzo Maresca's 100 per cent record ends in defeat' — 24 Oct 2026)."
    },
    'carabao-brighton-h-2627': {
        competition: 'Carabao Cup — Round 4',
        title: 'Manchester City 2-2 Brighton & Hove Albion (City win 4-3 pens)',
        meta: 'Etihad Stadium · Wed 28 Oct 2026 · FT',
        lineupConfirmed: false,
        result: {
            home: 2, away: 2,
            scorers: "Kovacic (MCI); Vitor Reis (MCI); Yalcouyé ~30' (BRI); Rutter (BRI) — City win 4-3 pens (Cherki wins it; Rulli saves Ayari & Dunk)"
        },
        lineup: [],
        notes: "Carabao Cup Round 4. Malick Yalcouyé gave Brighton the lead around the 30th minute. Mateo Kovacic equalised before half-time, and Georginio Rutter restored Brighton's lead early in the second half. Vitor Reis — flicking in Rayan Cherki's low free-kick — made it 2-2 with around 20 minutes remaining; it was his first goal for Manchester City. The shootout went City's way 4-3: Gerónimo Rulli saved both Yasin Ayari's and Lewis Dunk's spot-kicks; Rayan Cherki struck the winning penalty to seal progression. City advance to the Carabao Cup quarter-final where they face Bradford City in December. Sources: mancity.com ('City march on with dramatic penalty shootout win over Brighton' — 28 Oct 2026); Sky Sports ('Man City 2-2 Brighton 4-3 pens: Carabao Cup holders progress in shootout' — 28 Oct 2026); Yahoo Sports; VAVEL USA."
    },
    'brighton-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 0-1 Brighton & Hove Albion',
        meta: 'Etihad Stadium · Sat 31 Oct 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 0, away: 1,
            scorers: "Ayari 11' (BRI) — low cross missed by Nunes, deflected off De Cuyper's shin, tap-in from 6 yards"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Fernández' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 55, name: 'Cherki', on: 'Bouaddi' },
            { minute: 79, name: 'Foden', on: 'Ndiaye' }
        ],
        notes: "Premier League Matchday 9. City's second consecutive Premier League defeat — and Brighton's historic first win at the Etihad. Yasin Ayari tapped in from six yards in the 11th minute after a low cross was missed by Matheus Nunes, the ball deflecting off Maxim De Cuyper's shin into his path. Bart Verbruggen was outstanding for Brighton, making seven saves to keep City out throughout. Rayan Cherki replaced Bouaddi around the 55th minute and Phil Foden came on for Ndiaye around the 79th minute but City could not find an equaliser. Only Antoine Semenyo (knee, est. return December 2026) was absent. City remain top of the Premier League on 21 points (W7 D0 L2, GD +10) pending Arsenal's result at Liverpool on Sunday. Maresca: 'It feels similar to the Villa loss.' Sources: mancity.com ('City suffer narrow loss to Brighton' — 31 Oct 2026; 'City make 10 changes — Haaland, Bouaddi and Nunes all start' — 31 Oct 2026); skysports.com ('Man City 0-1 Brighton: Yasin Ayari and Bart Verbruggen the heroes in historic win for Seagulls at Etihad' — 31 Oct 2026)."
    },
    'leipzig-a-ucl-2627': {
        competition: 'UEFA Champions League — MD4',
        title: 'RB Leipzig 2-3 Manchester City',
        meta: 'Red Bull Arena, Leipzig · Wed 4 Nov 2026 · FT',
        lineupConfirmed: false,
        result: {
            home: 2, away: 3,
            scorers: "Lukeba OG 37', Fernández 58', Haaland 78' (MCI); Baku 49', Nusa 61' (RBL)"
        },
        lineup: [],
        notes: "UCL League Phase Matchday 4. City came from behind to win 3-2 at the Red Bull Arena. Castello Lukeba put the ball into his own net in the 37th minute to give City the lead, but Ridle Baku equalised for Leipzig in the 49th minute. Enzo Fernández restored City's advantage on 58' with his first European goal for the club. Antonio Nusa levelled for Leipzig in the 61st minute before Erling Haaland settled the tie with a header in the 78th minute — his 13th career goal against RB Leipzig. Enzo Maresca said he was 'happy with the three points' but noted City needed to be more careful in transition. City moved to third in the UCL league phase standings with P4 W3 D0 L1. Sources: ESPN ('RB Leipzig 2-3 Man City — Nov 4, 2026'); Sky Sports ('RB Leipzig 2-3 Man City: Haaland haunts Leipzig again' — 4 Nov 2026); Bundesliga.com (match report — 4 Nov 2026); mancity.com ('City seal come-from-behind win at Leipzig — 4 Nov 2026')."
    },
    'forest-a-2627': {
        competition: 'Premier League',
        title: 'Nottingham Forest 3-1 Manchester City',
        meta: 'City Ground, Nottingham · Sat 7 Nov 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 3, away: 1,
            scorers: "Cunha 6', Delap 18', 73' (NF); Cherki 52' (MCI)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        notes: "Premier League Matchday 10. Elliot Anderson returned to the City Ground — he signed for City from Forest in a club-record £116m deal in July 2026. Jair Cunha opened the scoring in the 6th minute; Liam Delap doubled the lead on 18'. Rayan Cherki pulled one back for City in the 52nd minute but Delap sealed the win with his second in the 73rd. City's third successive Premier League defeat drops them six points behind Arsenal at the top. Nunes, O'Reilly and Kovacic were all absent (injury doubts); Semenyo also out (knee, est. return December 2026). Sources: ESPN; Sky Sports; VAVEL USA; Sports Mole (confirmed XIs — 7 Nov 2026)."
    },
    'fulham-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 1-1 Fulham',
        meta: 'Etihad Stadium · Sat 21 Nov 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 1,
            scorers: "Muniz 16' (FUL); Anderson 57' (MCI — volley, Foden corner headed out by Berge)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: "O'Reilly" },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [],
        notes: "Premier League Matchday 11. Rodrigo Muniz gave Fulham the lead in the 16th minute. Erling Haaland had a goal ruled out shortly after — referee adjudged him to have fouled Bernd Leno, with VAR not overruling. Elliot Anderson equalised in the 57th minute with a volley from Phil Foden's corner, which Sander Berge had headed out. City could not find a winner; boos rang out at full-time. City's 20-match winning streak against Fulham ended. City are now winless in four Premier League games (Villa L, Brighton L, Forest L, Fulham D). Cherki started on the bench. Antoine Semenyo absent (knee, est. return December 2026). Sources: mancity.com ('City held to frustrating draw by Fulham' — 21 Nov 2026); skysports.com ('Man City 1-1 Fulham: Elliot Anderson equaliser ends losing streak but City held amid Erling Haaland goal debate' — 21 Nov 2026); ESPN; TNT Sports live commentary."
    },
    'napoli-h-ucl-2627': {
        competition: 'UEFA Champions League — MD5',
        title: 'Manchester City 2-2 Napoli',
        meta: 'Etihad Stadium · Tue 24 Nov 2026 · FT',
        lineupConfirmed: false,
        result: {
            home: 2, away: 2,
            scorers: "Bouaddi 67', Cherki 86' (MCI); Napoli 55', 76'"
        },
        lineup: [],
        notes: "UCL League Phase Matchday 5. Napoli led twice at the Etihad before City hit back twice to earn a share of the spoils. Ayyoub Bouaddi notched his first City goal in the 67th minute to equalise, before Napoli restored their lead shortly after. Rayan Cherki rescued a point with a late 86th-minute strike — his 8th goal of the 2026/27 season in all competitions. City's UCL record: P5 W3 D1 L1 (10 points, 6th in league phase). Sources: Sky Sports ('Man City 2-2 Napoli: Rayan Cherki equalises late but Enzo Maresca's team frustrate in Champions League draw' — 24 Nov 2026); mancity.com ('City hit back twice to share the spoils with Napoli' — 24 Nov 2026); ESPN ('Man City 2-2 Napoli (Nov 24, 2026) Game Analysis'); tempo.co ('Napoli Deny Manchester City Victory in 2-2 Champions League Stalemate'); nationpress.com ('Man City vs Napoli: Cherki seals 2-2 draw in 86th minute'); VAVEL USA (Nov 24, 2026)."
    },
    'leeds-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 2-0 Leeds United',
        meta: 'Etihad Stadium · Wed 2 Dec 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 2, away: 0,
            scorers: "Fernández 28' (Doku) (MCI); Haaland 40' (Ndiaye) (MCI)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Fernández' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 82, name: 'Elias', on: 'Fernández' },
            { minute: 82, name: "O'Reilly", on: 'Doku' }
        ],
        notes: "Premier League Matchday 13. City ended a six-game Premier League winless run with a clinical first-half display. Enzo Fernández opened the scoring in the 28th minute, finishing from Jérémy Doku's low cross for his 3rd PL goal of the season. Erling Haaland doubled the advantage in the 40th minute, converting Iliman Ndiaye's through ball — his 100th home league goal for Manchester City and his first ever against Leeds United, moving him above Eric Brook as City's second-highest all-time home league scorer. Former City goalkeeper James Trafford started in goal for Leeds on his first return to the Etihad since his £40m summer move. City managed the second half with composure; Allan Elias and Nico O'Reilly came on for Fernández and Doku in the 82nd minute. Antoine Semenyo returned to the bench after his nine-game knee injury absence. Sources: TNT Sports ('Manchester City 2-0 Leeds — Haaland's 100th home goal ends win drought at Etihad' — 2 Dec 2026); Yahoo Sports ('Man City end winless Premier League run with victory over Leeds' — 2 Dec 2026); VAVEL USA ('Summary, Manchester City 2-0 Leeds United in Premier League' — 2 Dec 2026); Sky Sports (confirmed lineups — 2 Dec 2026)."
    },
    'brentford-a-2627': {
        competition: 'Premier League',
        title: 'Brentford 1-1 Manchester City',
        meta: 'Gtech Community Stadium · Sat 5 Dec 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 1, away: 1,
            scorers: "Haaland 45+2' pen (MCI); Thiago 88' (BRE)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Dias' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: "O'Reilly" },
            { pos: 'MID', name: 'Kovačić' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Fernández' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [],
        notes: "Premier League Matchday 14. City made four changes from the Leeds win — Ruben Dias, Mateo Kovačić, Nico O'Reilly and Antoine Semenyo came in for Khusanov, Bouaddi, Gvardiol and Doku. Erling Haaland converted a penalty in first-half stoppage time (45+2') for his 12th Premier League goal of the season — awarded after O'Reilly was brought down inside the box by Jaidon Anthony. The lead did not last: Igor Thiago, returning from suspension, latched onto a ball that deflected off Dias from Guehi's attempted clearance to equalise in the 88th minute. City had the better xG (2.31 vs 2.11) and more shots (17 vs 14, 7 on target vs 4). Dango Ouattara was clean through late on but put his effort wide. The draw leaves City on 27 pts (W8 D3 L3), remaining 2nd in the Premier League. Sources: 101 Great Goals ('Brentford 1-1 Manchester City: Returning Thiago on target as Maresca's men miss chance to narrow Arsenal lead' — 5 Dec 2026); TNT Sports ('Brentford 0-1 Manchester City LIVE — Haaland scores 12th goal of season after converting penalty' — 5 Dec 2026); World Soccer Talk / WhoScored (confirmed lineups — 5 Dec 2026)."
    },
    'barcelona-a-ucl-2627': {
        competition: 'UEFA Champions League — MD6',
        title: 'Barcelona 2-1 Manchester City',
        meta: 'Camp Nou, Barcelona · Tue 8 Dec 2026 · FT',
        lineupConfirmed: false,
        result: {
            home: 2, away: 1,
            scorers: "Fermín López 34' (BAR); Haaland 73' (MCI); Raphinha 78' (BAR)"
        },
        lineup: [],
        notes: "UCL League Phase Matchday 6. Barcelona took the lead through Fermín López in the 34th minute. Erling Haaland equalised in the 73rd, but Raphinha restored Barcelona's advantage just five minutes later (78') to settle the tie. Abdukodir Khusanov went close to forcing a draw in stoppage time, hitting the post with a header. Barcelona move to the top of the UCL league phase standings with the win. City's UCL record: P6 W3 D1 L2 (10 points). City have one win from their last seven games across all competitions. Sources: ESPN ('Barcelona 2-1 Man City, 8 Dec 2026 Final Score'); NBC Sports ('Barcelona 2-1 Manchester City: Final score, goals, highlights, reaction'); Sports Mole ('Ruthless Raphinha scores again to hand Barcelona victory over Man City' — 8 Dec 2026); CBS Sports (Champions League Matchday 6); VAVEL USA."
    },
    'chelsea-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 3-3 Chelsea',
        meta: 'Etihad Stadium · Sat 12 Dec 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 3, away: 3,
            scorers: "Haaland 52', Ndiaye 62' (sub), Colwill 84' OG (MCI); Colwill 20', Rogers 74', Palmer 78' (CHE — after VAR review)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias (C)' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Semenyo' },
            { pos: 'FWD', name: 'Fernández' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { name: 'Ndiaye', on: 'Semenyo' },
            { name: 'Cherki' }
        ],
        notes: "Premier League Matchday 15. Maresca's first return fixture against Chelsea, his former club. Levi Colwill opened the scoring in the 20th minute, converting Pedro Neto's delivery at the back post. Haaland equalised in the 52nd minute — his 13th PL goal of 2026/27. Iliman Ndiaye, introduced from the bench, put City ahead with a finish in the 62nd minute — his first PL goal of the season. Morgan Rogers levelled for Chelsea in the 74th minute with a header on his 100th Premier League appearance. Cole Palmer restored the visitors' lead after a lengthy VAR review in the 78th minute. Colwill then turned a City cross into his own net in the 84th minute to make it 3-3 — a moment that rocked both sides. City pushed for a winner without finding one. Chelsea lineup: Martinez; Palestra, Acheampong, Colwill, Chavarría; Caicedo, Lavia; Rogers, Palmer, Neto; Emegha. Attendance: 60,356. City in PL 2026/27: W8 D4 L3, 28 pts, GD +10. Sources: Sky Sports ('Man City 3-3 Chelsea: VAR takes centre stage in chaotic game at Etihad as Enzo Maresca denied victory against former side' — 12 Dec 2026); VAVEL USA (12 Dec 2026); Sports Mole (12 Dec 2026); TNT Sports live commentary (12 Dec 2026)."
    },
    'bradford-h-efl-2627': {
        competition: 'Carabao Cup — Quarter-Final',
        title: 'Manchester City 5-0 Bradford City',
        meta: 'Etihad Stadium · Tue 15 Dec 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 5, away: 0,
            scorers: "O'Reilly 3', Lewis 33', Ait-Nouri 47', Cherki 51', Gillesphey OG 53'"
        },
        lineup: [
            { pos: 'GK',  name: 'Rulli' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Dias' },
            { pos: 'DEF', name: 'Vitor Reis' },
            { pos: 'DEF', name: "O'Reilly" },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Lewis' },
            { pos: 'MID', name: 'Cherki' },
            { pos: 'FWD', name: 'Foden' },
            { pos: 'FWD', name: 'Elias' },
            { pos: 'FWD', name: 'Semenyo' }
        ],
        subs: [
            { minute: 46, name: 'Ait-Nouri' }
        ],
        notes: "City eased into a fourth consecutive Carabao Cup semi-final with a commanding 5-0 victory over League One Bradford City. Matthew Pennington was shown a straight red card in the 6th minute for denying an obvious goalscoring opportunity — tripping Semenyo as he raced clear. Nico O'Reilly scored City's opener after just 3 minutes; Rico Lewis doubled the lead in the 33rd minute with a surging run from midfield. Rayan Ait-Nouri, introduced at half-time, made it 3-0 in the 47th. Rayan Cherki scored City's fourth in the 51st minute — adding to his three assists on the night. Macaulay Gillesphey's own goal completed the rout in the 53rd minute. Gerónimo Rulli captained City in goal. City are through to the semi-finals where the draw is yet to be confirmed. Sources: mancity.com ('City reach Carabao Cup semi-finals after five-star Bradford victory' — 15 Dec 2026); Sky Sports (live blog — 15 Dec 2026); VAVEL USA; World Soccer Talk (confirmed lineups); City Xtra on X (red card — 6')."
    },
    'arsenal-a-2627': {
        competition: 'Premier League',
        title: 'Arsenal 2-2 Manchester City',
        meta: 'Emirates Stadium · Sun 29 Nov 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 2, away: 2,
            scorers: "Haaland 34' (MCI — Gvardiol); Havertz 40' (ARS); Fernández 48' (MCI — Bouaddi); Timber 83' (ARS — corner)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Nunes' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Bouaddi' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Fernández' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        notes: "Premier League Matchday 12. City led twice — Haaland (34') from Gvardiol's cutback and Fernández (48') from Bouaddi's incisive pass — but Arsenal levelled both times. Kai Havertz headed in Mikel Merino's delivery at 40'. Jurriën Timber converted from an 83rd-minute corner to make it 2-2. City were denied a stoppage-time penalty appeal; Maresca said post-match 'we were denied a clear penalty.' Timber escaped a red card despite being accused of pulling Doku's hair. An Arsenal goal from Havertz was ruled out for offside in the first half. Arsenal top (29 pts); City 2nd (23 pts), 6 points behind. City winless in five Premier League games. Sources: ESPN ('Arsenal 2-2 Man City: Champions snatch point despite late VAR controversy' — 29 Nov 2026); Arseblog; 101greatgoals.com; FotMob (confirmed lineups — 29 Nov 2026)."
    },
    'hull-h-2627': {
        competition: 'Premier League',
        title: 'Manchester City 2-1 Hull City',
        meta: 'Etihad Stadium · Sat 19 Dec 2026 · FT',
        lineupConfirmed: true,
        result: {
            home: 2, away: 1,
            scorers: "Haaland 42', 76' (MCI); Ansah 86' (HUL — after Donnarumma error)"
        },
        lineup: [
            { pos: 'GK',  name: 'Donnarumma' },
            { pos: 'DEF', name: 'Khusanov' },
            { pos: 'DEF', name: 'Dias' },
            { pos: 'DEF', name: 'Guehi' },
            { pos: 'DEF', name: 'Gvardiol' },
            { pos: 'MID', name: 'Anderson' },
            { pos: 'MID', name: 'Fernández' },
            { pos: 'FWD', name: 'Ndiaye' },
            { pos: 'FWD', name: 'Cherki' },
            { pos: 'FWD', name: 'Doku' },
            { pos: 'FWD', name: 'Haaland' }
        ],
        subs: [
            { minute: 78, name: 'Semenyo', on: 'Ndiaye' },
            { minute: 78, name: "O'Reilly", on: 'Fernández' },
            { minute: 83, name: 'Foden', on: 'Cherki' },
            { name: 'Bouaddi', on: 'Anderson' }
        ],
        notes: "Premier League Matchday 16. Erling Haaland scored in each half — a 42nd-minute header from Gvardiol's cross and a 76th-minute finish (assist reported as Fernández) — to take his Premier League tally to 15 for 2026/27. Hull substitute Ilyas Ansah pulled one back in the 86th minute after Gianluigi Donnarumma passed the ball straight to him, making for a nervy finish. Maresca, asked about Donnarumma's errors, called him 'one of the best keepers in the world' and said he needed support. The win lifts City to 31 points (W9 D4 L3, GD +11), second and three points behind leaders Arsenal, and ended Hull's five-match unbeaten run. Hull XI: Tzolakis; Coyle, Ajayi, Egan, Mendy; Norton-Cuffy, Gourna-Douath, Slater; Crooks, Belloumi, Thomas (Ansah on the bench; top scorer McBurnie absent). Substitution minutes are from a single timeline and the Bouaddi change has no confirmed minute. City bench: Rulli, Reis, Nunes, Bouaddi, O'Reilly, Allan, Semenyo, Foden, Lewis. Sources: Sky Sports ('Man City 2-1 Hull: Erling Haaland scores twice but Gianluigi Donnarumma's error leads to nervy ending at Etihad' — 19 Dec 2026); mancity.com ('Haaland brace sees off stubborn Hull' — 19 Dec 2026); ESPN; TNT Sports; NBC Sports; Yahoo Sports (confirmed line-ups)."
    },
    'newcastle-a-2627': {
        competition: 'Premier League',
        title: 'Newcastle United vs Manchester City',
        meta: 'St James\' Park · Sat 26 Dec 2026 · 12:30 GMT',
        lineup: []
    },
    'everton-a-2627': {
        competition: 'Premier League',
        title: 'Everton vs Manchester City',
        meta: 'Goodison Park · Tue 29 Dec 2026 · 20:00 GMT',
        lineup: []
    },
    'lens-a-ucl-2627': {
        competition: 'UEFA Champions League — MD7',
        title: 'RC Lens vs Manchester City',
        meta: 'Stade Bollaert-Delelis, Lens · Wed 20 Jan 2027 · 20:00 GMT',
        lineup: []
    },
    'sporting-h-ucl-2627': {
        competition: 'UEFA Champions League — MD8',
        title: 'Manchester City vs Sporting CP',
        meta: 'Etihad Stadium · Wed 27 Jan 2027 · 20:00 GMT',
        lineup: []
    }
};

const matchModal = document.getElementById('match-modal');
const matchModalComp = document.getElementById('match-modal-comp');
const matchModalTitle = document.getElementById('match-modal-title');
const matchModalMeta = document.getElementById('match-modal-meta');
const matchModalBody = document.getElementById('match-modal-body');
const matchModalLineupTitle = document.getElementById('match-modal-lineup-title');
const matchModalLineup = document.getElementById('match-modal-lineup');
const matchModalSubsTitle = document.getElementById('match-modal-subs-title');
const matchModalSubs = document.getElementById('match-modal-subs');
const matchModalNotes = document.getElementById('match-modal-notes');
const matchModalOverlay = matchModal.querySelector('.player-modal-overlay');
const matchModalClose = matchModal.querySelector('.player-modal-close');

function openMatchModal(matchId) {
    const data = matchProfiles[matchId];
    if (!data) return;

    matchModalComp.textContent = data.competition;
    matchModalTitle.textContent = data.title;
    matchModalMeta.textContent = data.meta;

    if (data.result) {
        matchModalBody.innerHTML = `
            <div class="match-result">
                <div class="match-result-score">${data.result.home} - ${data.result.away}</div>
                <div class="match-result-scorers">${data.result.scorers}</div>
            </div>`;
    } else if (data.prediction) {
        const p = data.prediction;
        matchModalBody.innerHTML = `
            <div class="match-prediction">
                <div class="match-prediction-title">Win Probability${p.source ? ` <span class="match-prediction-source">— ${p.source}</span>` : ''}</div>
                <div class="match-prediction-bar">
                    <div class="match-prediction-segment city" style="width:${p.city}%">${p.city}%</div>
                    <div class="match-prediction-segment draw" style="width:${p.draw}%">${p.draw}%</div>
                    <div class="match-prediction-segment opp" style="width:${p.opp}%">${p.opp}%</div>
                </div>
                <div class="match-prediction-legend">
                    <span>City</span><span>Draw</span><span>Opponent</span>
                </div>
            </div>`;
    } else {
        matchModalBody.innerHTML = '';
    }

    const lineupLabel = data.lineupConfirmed ? 'Starting Lineup'
        : (data.result ? 'Starting Lineup' : 'Predicted Lineup');
    matchModalLineupTitle.textContent = lineupLabel;
    matchModalLineup.innerHTML = data.lineup.map(p =>
        `<li data-pos="${p.pos}">${p.name}</li>`
    ).join('');

    if (data.subs && data.subs.length) {
        matchModalSubsTitle.hidden = false;
        matchModalSubs.innerHTML = data.subs.map(s =>
            `<li data-min="${s.minute}">${s.name}${s.on ? ` <span style="color:var(--gray);font-size:0.75rem">↔ ${s.on}</span>` : ''}</li>`
        ).join('');
    } else {
        matchModalSubsTitle.hidden = true;
        matchModalSubs.innerHTML = '';
    }

    matchModalNotes.textContent = data.notes || '';

    matchModal.classList.remove('hidden');
    matchModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closeMatchModal() {
    matchModal.classList.add('hidden');
    matchModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

document.querySelectorAll('.match-card[data-match-id]').forEach(card => {
    card.addEventListener('click', () => openMatchModal(card.dataset.matchId));
});

matchModalOverlay.addEventListener('click', closeMatchModal);
matchModalClose.addEventListener('click', closeMatchModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !matchModal.classList.contains('hidden')) {
        closeMatchModal();
    }
});

// Live score: append a "Live on FotMob" button to upcoming/in-play match cards.
// Static-site friendly — no API or iframe (FotMob blocks iframing). One click opens
// the live match page on FotMob in a new tab.
const FOTMOB_MAN_CITY_URL = 'https://www.fotmob.com/teams/8456/overview/manchester-city';

document.querySelectorAll('.match-card').forEach(card => {
    const statusEl = card.querySelector('.match-status');
    if (!statusEl) return;
    const status = statusEl.textContent.trim().toLowerCase();
    // Only on upcoming or currently in-play matches
    if (statusEl.classList.contains('upcoming') || statusEl.classList.contains('live')) {
        const link = document.createElement('a');
        link.href = card.dataset.fotmobUrl || FOTMOB_MAN_CITY_URL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'live-score-button';
        link.innerHTML = '<span class="live-dot"></span>Live Score on FotMob ↗';
        // Stop card click (which opens modal) when clicking the button
        link.addEventListener('click', e => e.stopPropagation());
        card.appendChild(link);
    }
});

// Penalty Shootout Game
(function setupPenaltyGame() {
    const statusEl = document.getElementById('game-status');
    const cityScoreEl = document.getElementById('game-city-score');
    const oppScoreEl = document.getElementById('game-opp-score');
    const oppNameEl = document.getElementById('game-opp-name');
    const pickerEl = document.getElementById('game-opponent-picker');
    const goalEl = document.getElementById('game-goal');
    const ballEl = document.getElementById('game-ball');
    const keeperEl = document.getElementById('game-keeper');
    const keeperBadgeEl = document.getElementById('game-keeper-badge');
    const keeperShirtEl = document.getElementById('game-keeper-shirt');
    const keeperSleeveLEl = document.getElementById('game-keeper-sleeve-l');
    const keeperSleeveREl = document.getElementById('game-keeper-sleeve-r');
    const roundsEl = document.getElementById('game-rounds');
    const resetEl = document.getElementById('game-reset');
    const zones = goalEl.querySelectorAll('.game-zone');

    const ZONES = ['left', 'center', 'right'];
    const TOTAL_ROUNDS = 5;

    const CITY_BADGE = 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg';
    const CITY_KIT = '#6cabdd'; // sky blue keeper kit

    const TEAM_KITS = {
        'Chelsea':           { badge: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Chelsea_FC.svg/330px-Chelsea_FC.svg.png',                kit: '#ffd83d' },
        'Arsenal':           { badge: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/330px-Arsenal_FC.svg.png',                kit: '#1f7a3d' },
        'Liverpool':         { badge: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/330px-Liverpool_FC.svg.png',            kit: '#ffd83d' },
        'Manchester United': { badge: 'https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Manchester_United_FC_crest.svg/330px-Manchester_United_FC_crest.svg.png', kit: '#1f7a3d' }
    };

    function setKeeperKit(team) {
        const kit = team === 'Manchester City'
            ? { badge: CITY_BADGE, kit: CITY_KIT }
            : (TEAM_KITS[team] || { badge: '', kit: '#ffd83d' });
        keeperBadgeEl.setAttributeNS('http://www.w3.org/1999/xlink', 'href', kit.badge);
        keeperBadgeEl.setAttribute('href', kit.badge);
        keeperShirtEl.setAttribute('fill', kit.kit);
        keeperSleeveLEl.setAttribute('fill', kit.kit);
        keeperSleeveREl.setAttribute('fill', kit.kit);
    }

    let state = null;

    function reset(opponent) {
        state = {
            opponent,
            cityScore: 0,
            oppScore: 0,
            round: 0,
            phase: 'city',
            rounds: []
        };
        oppNameEl.textContent = opponent;
        cityScoreEl.textContent = '0';
        oppScoreEl.textContent = '0';
        roundsEl.innerHTML = '';
        resetEl.hidden = true;
        pickerEl.hidden = true;
        goalEl.hidden = false;
        // Keeper always visible from game start, defaults to center
        keeperEl.hidden = false;
        keeperEl.className = 'game-keeper center';
        nextTurn();
    }

    function nextTurn() {
        // End of regulation: if scores differ, game over. Otherwise go to sudden death.
        // In sudden death, end as soon as scores differ at the end of a round.
        if (state.round >= TOTAL_ROUNDS && state.phase === 'city' && state.cityScore !== state.oppScore) {
            return endGame();
        }
        ballEl.hidden = true;
        ballEl.className = 'game-ball';
        keeperEl.className = 'game-keeper center';
        enableZones();
        const isSD = state.round >= TOTAL_ROUNDS;
        const label = isSD ? `Sudden Death (round ${state.round - TOTAL_ROUNDS + 1})` : `Round ${state.round + 1}`;
        if (state.phase === 'city') {
            // City shoots — opponent's keeper in goal
            setKeeperKit(state.opponent);
            statusEl.textContent = `${label}: City shoots — pick a corner!`;
        } else {
            // Opponent shoots — City's keeper in goal (you)
            setKeeperKit('Manchester City');
            statusEl.textContent = `${label}: ${state.opponent} shoots — dive!`;
        }
    }

    function enableZones() { zones.forEach(z => z.classList.remove('disabled')); }
    function disableZones() { zones.forEach(z => z.classList.add('disabled')); }

    function randomZone() {
        return ZONES[Math.floor(Math.random() * ZONES.length)];
    }

    function renderRoundsBar() {
        roundsEl.innerHTML = '';
        const total = Math.max(TOTAL_ROUNDS, state.rounds.length);

        function row(label, key) {
            const tr = document.createElement('div');
            tr.className = 'game-rounds-row';
            const lbl = document.createElement('span');
            lbl.className = 'game-rounds-label';
            lbl.textContent = label;
            tr.appendChild(lbl);
            for (let i = 0; i < total; i++) {
                const r = state.rounds[i] || {};
                const m = document.createElement('div');
                m.className = 'game-round-marker' + (r[key] ? ' ' + r[key] : '');
                if (i >= TOTAL_ROUNDS) m.classList.add('sudden-death');
                tr.appendChild(m);
            }
            return tr;
        }

        roundsEl.appendChild(row('City', 'city'));
        roundsEl.appendChild(row(state.opponent, 'opp'));
    }

    function handleZoneClick(choice) {
        if (!state) return;
        disableZones();
        if (state.phase === 'city') {
            // User is striker. Random keeper dive.
            const keeperDive = randomZone();
            const scored = keeperDive !== choice;
            ballEl.className = 'game-ball ' + choice;
            ballEl.hidden = false;
            keeperEl.className = 'game-keeper ' + keeperDive;
            setTimeout(() => {
                if (scored) {
                    state.cityScore++;
                    cityScoreEl.textContent = state.cityScore;
                    statusEl.textContent = '⚽ GOAL!';
                } else {
                    statusEl.textContent = '🧤 SAVED!';
                }
                state.rounds[state.round] = state.rounds[state.round] || {};
                state.rounds[state.round].city = scored ? 'goal' : 'miss';
                renderRoundsBar();
                state.phase = 'opp';
                setTimeout(nextTurn, 1400);
            }, 500);
        } else {
            // User is keeper. Random striker shot.
            const shot = randomZone();
            const saved = shot === choice;
            ballEl.className = 'game-ball ' + shot;
            ballEl.hidden = false;
            keeperEl.className = 'game-keeper ' + choice;
            setTimeout(() => {
                if (!saved) {
                    state.oppScore++;
                    oppScoreEl.textContent = state.oppScore;
                    statusEl.textContent = `⚽ ${state.opponent} scores!`;
                } else {
                    statusEl.textContent = '🧤 BIG SAVE!';
                }
                state.rounds[state.round] = state.rounds[state.round] || {};
                state.rounds[state.round].opp = saved ? 'miss' : 'goal';
                renderRoundsBar();
                state.round++;
                state.phase = 'city';
                setTimeout(nextTurn, 1400);
            }, 500);
        }
    }

    function endGame() {
        ballEl.hidden = true;
        keeperEl.className = 'game-keeper center';
        disableZones();
        if (state.cityScore > state.oppScore) {
            statusEl.textContent = `🏆 City win ${state.cityScore}-${state.oppScore}!`;
        } else {
            statusEl.textContent = `😢 ${state.opponent} win ${state.oppScore}-${state.cityScore}`;
        }
        resetEl.hidden = false;
    }

    pickerEl.addEventListener('click', e => {
        const btn = e.target.closest('.game-opp-btn');
        if (!btn) return;
        reset(btn.dataset.opp);
    });

    zones.forEach(z => z.addEventListener('click', () => handleZoneClick(z.dataset.zone)));

    resetEl.addEventListener('click', () => {
        goalEl.hidden = true;
        pickerEl.hidden = false;
        resetEl.hidden = true;
        roundsEl.innerHTML = '';
        cityScoreEl.textContent = '0';
        oppScoreEl.textContent = '0';
        statusEl.textContent = 'Pick your opponent to start';
        keeperEl.hidden = true;
        ballEl.hidden = true;
        state = null;
    });
})();

// Score Predictor
(function setupScorePredictor() {
    const listEl = document.getElementById('predictor-list');
    const pointsEl = document.getElementById('predictor-points');
    const tierEl = document.getElementById('predictor-tier');
    const celebEl = document.getElementById('predictor-celebration');
    const celebTextEl = document.getElementById('predictor-celebration-text');
    const STORAGE_KEY = 'mcfc-predictions';
    const TIER_KEY = 'mcfc-tier-reached';

    const TIERS = [
        { min: 100, label: 'Pep Disciple', msg: 'Pep would be proud!' },
        { min: 50,  label: 'Sky Blue Oracle', msg: 'You\'re reading the game like Bernardo!' },
        { min: 20,  label: 'Etihad Expert', msg: 'Etihad Expert unlocked — top of the leaderboard!' },
        { min: 10,  label: 'Predicting Pro', msg: 'Predicting Pro! You\'re on a roll.' },
        { min: 5,   label: 'Rising Talent', msg: 'Nice start — Rising Talent earned!' }
    ];

    function currentTier(points) {
        return TIERS.find(t => points >= t.min) || null;
    }

    function loadPredictions() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        } catch { return {}; }
    }

    function savePredictions(p) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    }

    // 5 = exact, 2 = correct outcome + at least one score right, 1 = outcome only, 0 = miss
    function scorePrediction(pred, result) {
        if (!pred || !result) return 0;
        if (pred.home === result.home && pred.away === result.away) return 5;
        const predOutcome = Math.sign(pred.home - pred.away);
        const realOutcome = Math.sign(result.home - result.away);
        if (predOutcome !== realOutcome) return 0;
        if (pred.home === result.home || pred.away === result.away) return 2;
        return 1;
    }

    function render() {
        listEl.innerHTML = '';
        const predictions = loadPredictions();
        let totalPoints = 0;

        Object.entries(matchProfiles).forEach(([id, match]) => {
            // Parse the home/away teams from the title (format: "Home vs Away" or "Home X-Y Away")
            // Fall back to scraping from #matches if title is ambiguous.
            const card = document.querySelector(`.match-card[data-match-id="${id}"]`);
            if (!card) return;
            const homeName = card.querySelector('.team.home .team-name')?.textContent.trim();
            const awayName = card.querySelector('.team:not(.home) .team-name')?.textContent.trim();
            if (!homeName || !awayName) return;

            const pred = predictions[id];
            const wrap = document.createElement('div');
            wrap.className = 'predictor-card';

            const title = document.createElement('div');
            title.className = 'predictor-match-name';
            title.textContent = `${homeName} vs ${awayName}`;
            const meta = document.createElement('div');
            meta.className = 'predictor-match-meta';
            meta.textContent = match.meta || match.competition || '';
            wrap.appendChild(title);
            wrap.appendChild(meta);

            const inputs = document.createElement('div');
            inputs.className = 'predictor-inputs';
            inputs.innerHTML = `
                <div class="predictor-team">
                    <span class="predictor-team-name">${homeName}</span>
                    <input class="predictor-input" type="number" min="0" max="20" data-side="home" value="${pred?.home ?? ''}">
                </div>
                <span class="predictor-dash">–</span>
                <div class="predictor-team">
                    <input class="predictor-input" type="number" min="0" max="20" data-side="away" value="${pred?.away ?? ''}">
                    <span class="predictor-team-name">${awayName}</span>
                </div>
                <button class="predictor-save${pred ? ' saved' : ''}">${pred ? 'Saved' : 'Save'}</button>
            `;
            wrap.appendChild(inputs);

            const homeIn = inputs.querySelector('[data-side="home"]');
            const awayIn = inputs.querySelector('[data-side="away"]');
            const saveBtn = inputs.querySelector('.predictor-save');

            // Lock inputs once the match has a result
            if (match.result) {
                homeIn.disabled = true;
                awayIn.disabled = true;
                saveBtn.disabled = true;
                saveBtn.style.display = 'none';
            }

            saveBtn.addEventListener('click', () => {
                const h = parseInt(homeIn.value, 10);
                const a = parseInt(awayIn.value, 10);
                if (Number.isNaN(h) || Number.isNaN(a)) return;
                const all = loadPredictions();
                all[id] = { home: h, away: a };
                savePredictions(all);
                saveBtn.textContent = 'Saved';
                saveBtn.classList.add('saved');
            });

            [homeIn, awayIn].forEach(inp => inp.addEventListener('input', () => {
                saveBtn.textContent = 'Save';
                saveBtn.classList.remove('saved');
            }));

            if (match.result) {
                const pts = scorePrediction(pred, match.result);
                totalPoints += pts;
                const res = document.createElement('div');
                res.className = 'predictor-result ' + (pts === 5 ? 'exact' : pts > 0 ? 'partial' : 'miss');
                const actualText = `Result: ${match.result.home}–${match.result.away}` +
                    (pred ? ` · Your guess: ${pred.home}–${pred.away}` : ' · No prediction');
                res.innerHTML = `<span>${actualText}</span><span class="predictor-result-points">+${pts} pts</span>`;
                wrap.appendChild(res);
            }

            listEl.appendChild(wrap);
        });

        pointsEl.textContent = totalPoints;

        // Tier badge + celebration on level-up
        const tier = currentTier(totalPoints);
        if (tier) {
            tierEl.hidden = false;
            tierEl.textContent = tier.label;
        } else {
            tierEl.hidden = true;
        }

        const previouslyReached = parseInt(localStorage.getItem(TIER_KEY) || '0', 10);
        const reachedNow = tier ? tier.min : 0;
        if (reachedNow > previouslyReached) {
            celebEl.hidden = false;
            celebTextEl.textContent = tier.msg;
            localStorage.setItem(TIER_KEY, String(reachedNow));
        } else if (tier) {
            // Keep banner visible only briefly when freshly achieved; otherwise hide
            celebEl.hidden = true;
        } else {
            celebEl.hidden = true;
        }
    }

    render();
})();
