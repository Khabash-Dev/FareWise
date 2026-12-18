const Bike = {

    sango_iwo_road: "₦500",
    sango_mokola: "₦200",
    sango_orita_meerin: "₦400",
    sango_bodija: "₦400",
    sango_ojoo: "₦700",
    sango_the_polytechnic_ibadan: "₦200",
    sango_university_of_ibadan: "₦300",
    sango_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    sango_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    sango_apata: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)", "From Challenge to Apata (₦400)"],
    sango_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    challenge_mokola: "₦500",
    challenge_iwo_road: "₦700",
    challenge_ring_road: "₦300",
    challenge_dugbe: "₦400",
    challenge_university_of_ibadan: ["Take Mokola (₦500)", "From Mokola to University of Ibadan (₦500)"],
    challenge_sango: ["Take Mokola (₦500)", "From Mokola to Sango (₦200)"],
    challenge_apata: "₦400",
    challenge_bodija: ["Take Mokola (₦500)", "From Mokola to Bodija (₦300)"],
    challenge_ojoo: ["Take Iwo Road (₦700)", "From Iwo Road to Ojoo (₦400)"],
    challenge_the_polytechnic_ibadan: ["Take Mokola (₦500)", "From Mokola to Poly Ibadan (₦200)"],
    challenge_orita_meerin: "₦400",

    mokola_sango: "₦200",
    iworoad_sango: "₦500",


    // From Mokola
    mokola_dugbe: "₦200",
    mokola_challenge: "₦500",
    mokola_university_of_ibadan: "₦500",
    mokola_the_polytechnic_ibadan: "₦200",
    mokola_ojoo: "₦600",
    mokola_iwo_road: "₦500",
    mokola_bodija: "₦300",
    mokola_orita_meerin: "₦300",
    mokola_apata: ["Take Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    mokola_ring_road: "₦400",

    // From Dugbe
    dugbe_mokola: "₦200",
    dugbe_sango: ["Take Mokola (₦200)", "From Mokola to Sango (₦200)"],
    dugbe_challenge: "₦400",
    dugbe_university_of_ibadan: ["Take Mokola (₦200)", "From Mokola to UI (₦500)"],
    dugbe_the_polytechnic_ibadan: ["Take Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    dugbe_ojoo: ["Take Mokola (₦200)", "From Mokola to Ojoo (₦600)"],
    dugbe_iworoad: "₦600",
    dugbe_bodija: "₦400",
    dugbe_orita_meerin: "₦300",
    dugbe_apata: "₦400",
    dugbe_ringroad: "₦300",

    // From University of Ibadan (UI)
    university_of_ibadan_sango: "₦300",
    university_of_ibadan_mokola: "₦500",
    university_of_ibadan_the_polytechnic_ibadan: "₦200",
    university_of_ibadan_ojoo: "₦300",
    university_of_ibadan_iworoad: "₦500",
    university_of_ibadan_bodija: "₦300",
    university_of_ibadan_dugbe: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)"],
    university_of_ibadan_challenge: ["Take Mokola (₦500)", "From Mokola to Challenge (₦500)"],
    university_of_ibadan_orita_meerin: ["Take Mokola (₦500)", "From Mokola to Orita Meerin (₦300)"],
    university_of_ibadan_apata: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    university_of_ibadan_ringroad: ["Take Mokola (₦500)", "From Mokola to Ring Road (₦400)"],

    // From The Polytechnic Ibadan
    the_polytechnic_ibadan_sango: "₦200",
    the_polytechnic_ibadan_mokola: "₦200",
    the_polytechnic_ibadan_university_of_ibadan: "₦200",
    the_polytechnic_ibadan_ojoo: "₦400",
    the_polytechnic_ibadan_iwo_road: "₦500",
    the_polytechnic_ibadan_bodija: "₦300",
    the_polytechnic_ibadan_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    the_polytechnic_ibadan_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    the_polytechnic_ibadan_orita_meerin: "₦400",
    the_polytechnic_ibadan_apata: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    the_polytechnic_ibadan_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    // From Ojoo
    ojoo_sango: "₦700",
    ojoo_university_of_ibadan: "₦300",
    ojoo_the_polytechnic_ibadan: "₦400",
    ojoo_iwo_road: "₦400",
    ojoo_bodija: "₦400",
    ojoo_mokola: "₦600",
    ojoo_dugbe: ["Take Mokola (₦600)", "From Mokola to Dugbe (₦200)"],
    ojoo_challenge: ["Take Iwo Road (₦400)", "From Iwo Road to Challenge (₦700)"],
    ojoo_orita_meerin: ["Take Iwo Road (₦400)", "From Iwo Road to Orita Meerin (₦400)"],
    ojoo_apata: ["Take Iwo Road (₦400)", "From Iwo Road to Apata (₦800)"],
    ojoo_ring_road: ["Take Iwo Road (₦400)", "From Iwo Road to Ring Road (₦600)"],

    // From Iwo Road
    iwo_road_ojoo: "₦400",
    iwo_road_university_of_ibadan: "₦500",
    iwo_road_the_polytechnic_ibadan: "₦500",
    iwo_road_bodija: "₦400",
    iwo_road_mokola: "₦500",
    iwo_road_dugbe: "₦600",
    iwo_road_challenge: "₦700",
    iwo_road_orita_meerin: "₦400",
    iwo_road_apata: "₦800",
    iwo_road_ring_road: "₦600",

    // From Bodija
    bodija_sango: "₦400",
    bodija_mokola: "₦300",
    bodija_university_of_ibadan: "₦300",
    bodija_the_polytechnic_ibadan: "₦300",
    bodija_ojoo: "₦400",
    bodija_iwo_road: "₦400",
    bodija_dugbe: "₦400",
    bodija_challenge: ["Take Mokola (₦300)", "From Mokola to Challenge (₦500)"],
    bodija_orita_meerin: "₦400",
    bodija_apata: ["Take Dugbe (₦400)", "From Dugbe to Apata (₦400)"],
    bodija_ring_road: ["Take Mokola (₦300)", "From Mokola to Ring Road (₦400)"],

    // From Orita Meerin
    orita_meerin_sango: "₦400",
    orita_meerin_mokola: "₦300",
    orita_meerin_dugbe: "₦300",
    orita_meerin_challenge: "₦400",
    orita_meerin_iwo_road: "₦400",
    orita_meerin_bodija: "₦400",
    orita_meerin_the_polytechnic_ibadan: "₦400",
    orita_meerin_university_of_ibadan: ["Take Mokola (₦300)", "From Mokola to UI (₦500)"],
    orita_meerin_ojoo: ["Take Iwo Road (₦400)", "From Iwo Road to Ojoo (₦400)"],
    orita_meerin_apata: ["Take Dugbe (₦300)", "From Dugbe to Apata (₦400)"],
    orita_meerin_ring_road: "₦400",

    // From Apata
    apata_dugbe: "₦400",
    apata_challenge: "₦400",
    apata_ring_road: "₦300",
    apata_iwo_road: "₦800",
    apata_mokola: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)"],
    apata_sango: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Sango (₦200)"],
    apata_bodija: ["Take Dugbe (₦400)", "From Dugbe to Bodija (₦400)"],
    apata_orita_meerin: ["Take Dugbe (₦400)", "From Dugbe to Orita Meerin (₦300)"],
    apata_university_of_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to UI (₦500)"],
    apata_the_polytechnic_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    apata_ojoo: ["Take Iwo Road (₦800)", "From Iwo Road to Ojoo (₦400)"],

    // From Ring Road
    ring_road_challenge: "₦300",
    ring_road_dugbe: "₦300",
    ring_road_apata: "₦300",
    ring_road_mokola: "₦400",
    ring_road_orita_meerin: "₦400",
    ring_road_iwo_road: "₦600",
    ring_road_sango: ["Take Mokola (₦400)", "From Mokola to Sango (₦200)"],
    ring_road_bodija: ["Take Mokola (₦400)", "From Mokola to Bodija (₦300)"],
    ring_road_university_of_ibadan: ["Take Mokola (₦400)", "From Mokola to UI (₦500)"],
    ring_road_the_polytechnic_ibadan: ["Take Mokola (₦400)", "From Mokola to Poly Ibadan (₦200)"],
    ring_road_ojoo: ["Take Iwo Road (₦600)", "From Iwo Road to Ojoo (₦400)"]
};


const Keke = {

    sango_iwo_road: "₦500",
    sango_mokola: "₦200",
    sango_orita_meerin: "₦400",
    sango_bodija: "₦400",
    sango_ojoo: "₦700",
    sango_the_polytechnic_ibadan: "₦200",
    sango_university_of_ibadan: "₦300",
    sango_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    sango_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    sango_apata: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)", "From Challenge to Apata (₦400)"],
    sango_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    challenge_mokola: "₦500",
    challenge_iwo_road: "₦700",
    challenge_ring_road: "₦300",
    challenge_dugbe: "₦400",
    challenge_university_of_ibadan: ["Take Mokola (₦500)", "From Mokola to University of Ibadan (₦500)"],
    challenge_sango: ["Take Mokola (₦500)", "From Mokola to Sango (₦200)"],
    challenge_apata: "₦400",
    challenge_bodija: ["Take Mokola (₦500)", "From Mokola to Bodija (₦300)"],
    challenge_ojoo: ["Take Iwo Road (₦700)", "From Iwo Road to Ojoo (₦400)"],
    challenge_the_polytechnic_ibadan: ["Take Mokola (₦500)", "From Mokola to Poly Ibadan (₦200)"],
    challenge_orita_meerin: "₦400",

    mokola_sango: "₦200",
    iworoad_sango: "₦500",


    // From Mokola
    mokola_dugbe: "₦200",
    mokola_challenge: "₦500",
    mokola_university_of_ibadan: "₦500",
    mokola_the_polytechnic_ibadan: "₦200",
    mokola_ojoo: "₦600",
    mokola_iwo_road: "₦500",
    mokola_bodija: "₦300",
    mokola_orita_meerin: "₦300",
    mokola_apata: ["Take Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    mokola_ring_road: "₦400",

    // From Dugbe
    dugbe_mokola: "₦200",
    dugbe_sango: ["Take Mokola (₦200)", "From Mokola to Sango (₦200)"],
    dugbe_challenge: "₦400",
    dugbe_university_of_ibadan: ["Take Mokola (₦200)", "From Mokola to UI (₦500)"],
    dugbe_the_polytechnic_ibadan: ["Take Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    dugbe_ojoo: ["Take Mokola (₦200)", "From Mokola to Ojoo (₦600)"],
    dugbe_iwo_road: "₦600",
    dugbe_bodija: "₦400",
    dugbe_orita_meerin: "₦300",
    dugbe_apata: "₦400",
    dugbe_ring_road: "₦300",

    // From University of Ibadan (UI)
    university_of_ibadan_sango: "₦300",
    university_of_ibadan_mokola: "₦500",
    university_of_ibadan_the_polytechnic_ibadan: "₦200",
    university_of_ibadan_ojoo: "₦300",
    university_of_ibadan_iwo_road: "₦500",
    university_of_ibadan_bodija: "₦300",
    university_of_ibadan_dugbe: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)"],
    university_of_ibadan_challenge: ["Take Mokola (₦500)", "From Mokola to Challenge (₦500)"],
    university_of_ibadan_orita_meerin: ["Take Mokola (₦500)", "From Mokola to Orita Meerin (₦300)"],
    university_of_ibadan_apata: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    university_of_ibadan_ring_road: ["Take Mokola (₦500)", "From Mokola to Ring Road (₦400)"],

    // From The Polytechnic Ibadan
    the_polytechnic_ibadan_sango: "₦200",
    the_polytechnic_ibadan_mokola: "₦200",
    the_polytechnic_ibadan_university_of_ibadan: "₦200",
    the_polytechnic_ibadan_ojoo: "₦400",
    the_polytechnic_ibadan_iwo_road: "₦500",
    the_polytechnic_ibadan_bodija: "₦300",
    the_polytechnic_ibadan_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    the_polytechnic_ibadan_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    the_polytechnic_ibadan_orita_meerin: "₦400",
    the_polytechnic_ibadan_apata: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    the_polytechnic_ibadan_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    // From Ojoo
    ojoo_sango: "₦700",
    ojoo_university_of_ibadan: "₦300",
    ojoo_the_polytechnic_ibadan: "₦400",
    ojoo_iwo_road: "₦400",
    ojoo_bodija: "₦400",
    ojoo_mokola: "₦600",
    ojoo_dugbe: ["Take Mokola (₦600)", "From Mokola to Dugbe (₦200)"],
    ojoo_challenge: ["Take Iwo Road (₦400)", "From Iwo Road to Challenge (₦700)"],
    ojoo_orita_meerin: ["Take Iwo Road (₦400)", "From Iwo Road to Orita Meerin (₦400)"],
    ojoo_apata: ["Take Iwo Road (₦400)", "From Iwo Road to Apata (₦800)"],
    ojoo_ring_road: ["Take Iwo Road (₦400)", "From Iwo Road to Ring Road (₦600)"],

    // From Iwo Road
    iwo_road_ojoo: "₦400",
    iwo_road_university_of_ibadan: "₦500",
    iwo_road_the_polytechnic_ibadan: "₦500",
    iwo_road_bodija: "₦400",
    iwo_road_mokola: "₦500",
    iwo_road_dugbe: "₦600",
    iwo_road_challenge: "₦700",
    iwo_road_orita_meerin: "₦400",
    iwo_road_apata: "₦800",
    iwo_road_ring_road: "₦600",

    // From Bodija
    bodija_sango: "₦400",
    bodija_mokola: "₦300",
    bodija_university_of_ibadan: "₦300",
    bodija_the_polytechnic_ibadan: "₦300",
    bodija_ojoo: "₦400",
    bodija_iwo_road: "₦400",
    bodija_dugbe: "₦400",
    bodija_challenge: ["Take Mokola (₦300)", "From Mokola to Challenge (₦500)"],
    bodija_orita_meerin: "₦400",
    bodija_apata: ["Take Dugbe (₦400)", "From Dugbe to Apata (₦400)"],
    bodija_ring_road: ["Take Mokola (₦300)", "From Mokola to Ring Road (₦400)"],

    // From Orita Meerin
    orita_merin_sango: "₦400",
    orita_merin_mokola: "₦300",
    orita_merin_dugbe: "₦300",
    orita_merin_challenge: "₦400",
    orita_merin_iwo_road: "₦400",
    orita_merin_bodija: "₦400",
    orita_merin_the_polytechnic_ibadan: "₦400",
    orita_merin_university_of_ibadan: ["Take Mokola (₦300)", "From Mokola to UI (₦500)"],
    orita_merin_ojoo: ["Take Iwo Road (₦400)", "From Iwo Road to Ojoo (₦400)"],
    orita_merin_apata: ["Take Dugbe (₦300)", "From Dugbe to Apata (₦400)"],
    orita_merin_ring_road: "₦400",

    // From Apata
    apata_dugbe: "₦400",
    apata_challenge: "₦400",
    apata_ring_road: "₦300",
    apata_iwo_road: "₦800",
    apata_mokola: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)"],
    apata_sango: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Sango (₦200)"],
    apata_bodija: ["Take Dugbe (₦400)", "From Dugbe to Bodija (₦400)"],
    apata_orita_meerin: ["Take Dugbe (₦400)", "From Dugbe to Orita Meerin (₦300)"],
    apata_university_of_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to UI (₦500)"],
    apata_the_polytechnic_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    apata_ojoo: ["Take Iwo Road (₦800)", "From Iwo Road to Ojoo (₦400)"],

    // From Ring Road
    ring_road_challenge: "₦300",
    ring_road_dugbe: "₦300",
    ring_road_apata: "₦300",
    ring_road_mokola: "₦400",
    ring_road_orita_meerin: "₦400",
    ring_road_iwo_road: "₦600",
    ring_road_sango: ["Take Mokola (₦400)", "From Mokola to Sango (₦200)"],
    ring_road_bodija: ["Take Mokola (₦400)", "From Mokola to Bodija (₦300)"],
    ring_road_university_of_ibadan: ["Take Mokola (₦400)", "From Mokola to UI (₦500)"],
    ring_road_the_polytechnic_ibadan: ["Take Mokola (₦400)", "From Mokola to Poly Ibadan (₦200)"],
    ring_road_ojoo: ["Take Iwo Road (₦600)", "From Iwo Road to Ojoo (₦400)"]
};

const Taxi = {

    sango_iwo_road: "₦500",
    sango_mokola: "₦200",
    sango_orita_merin: "₦400",
    sango_bodija: "₦400",
    sango_ojoo: "₦700",
    sango_the_polytechnic_ibadan: "₦200",
    sango_university_of_ibadan: "₦300",
    sango_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    sango_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    sango_apata: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)", "From Challenge to Apata (₦400)"],
    sango_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    challenge_mokola: "₦500",
    challenge_iwo_road: "₦700",
    challenge_ring_road: "₦300",
    challenge_dugbe: "₦400",
    challenge_university_of_ibadan: ["Take Mokola (₦500)", "From Mokola to University of Ibadan (₦500)"],
    challenge_sango: ["Take Mokola (₦500)", "From Mokola to Sango (₦200)"],
    challenge_apata: "₦400",
    challenge_bodija: ["Take Mokola (₦500)", "From Mokola to Bodija (₦300)"],
    challenge_ojoo: ["Take Iwo Road (₦700)", "From Iwo Road to Ojoo (₦400)"],
    challenge_the_polytechnic_ibadan: ["Take Mokola (₦500)", "From Mokola to Poly Ibadan (₦200)"],
    challenge_orita_merin: "₦400",

    mokola_sango: "₦200",
    iworoad_sango: "₦500",


    // From Mokola
    mokola_dugbe: "₦200",
    mokola_challenge: "₦500",
    mokola_university_of_ibadan: "₦500",
    mokola_the_polytechnic_ibadan: "₦200",
    mokola_ojoo: "₦600",
    mokola_iwo_road: "₦500",
    mokola_bodija: "₦300",
    mokola_orita_merin: "₦300",
    mokola_apata: ["Take Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    mokola_ring_road: "₦400",

    // From Dugbe
    dugbe_mokola: "₦200",
    dugbe_sango: ["Take Mokola (₦200)", "From Mokola to Sango (₦200)"],
    dugbe_challenge: "₦400",
    dugbe_university_of_ibadan: ["Take Mokola (₦200)", "From Mokola to UI (₦500)"],
    dugbe_the_polytechnic_ibadan: ["Take Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    dugbe_ojoo: ["Take Mokola (₦200)", "From Mokola to Ojoo (₦600)"],
    dugbe_iwo_road: "₦600",
    dugbe_bodija: "₦400",
    dugbe_orita_merin: "₦300",
    dugbe_apata: "₦400",
    dugbe_ring_road: "₦300",

    // From University of Ibadan (UI)
    university_of_ibadan_sango: "₦300",
    university_of_ibadan_mokola: "₦500",
    university_of_ibadan_the_polytechnic_ibadan: "₦200",
    university_of_ibadan_ojoo: "₦300",
    university_of_ibadan_iwo_road: "₦500",
    university_of_ibadan_bodija: "₦300",
    university_of_ibadan_dugbe: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)"],
    university_of_ibadan_challenge: ["Take Mokola (₦500)", "From Mokola to Challenge (₦500)"],
    university_of_ibadan_orita_merin: ["Take Mokola (₦500)", "From Mokola to Orita Meerin (₦300)"],
    university_of_ibadan_apata: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    university_of_ibadan_ring_road: ["Take Mokola (₦500)", "From Mokola to Ring Road (₦400)"],

    // From The Polytechnic Ibadan
    the_polytechnic_ibadan_sango: "₦200",
    the_polytechnic_ibadan_mokola: "₦200",
    the_polytechnic_ibadan_university_of_ibadan: "₦200",
    the_polytechnic_ibadan_ojoo: "₦400",
    the_polytechnic_ibadan_iwo_road: "₦500",
    the_polytechnic_ibadan_bodija: "₦300",
    the_polytechnic_ibadan_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    the_polytechnic_ibadan_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    the_polytechnic_ibadan_orita_merin: "₦400",
    the_polytechnic_ibadan_apata: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    the_polytechnic_ibadan_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    // From Ojoo
    ojoo_sango: "₦700",
    ojoo_university_of_ibadan: "₦300",
    ojoo_the_polytechnic_ibadan: "₦400",
    ojoo_iwo_road: "₦400",
    ojoo_bodija: "₦400",
    ojoo_mokola: "₦600",
    ojoo_dugbe: ["Take Mokola (₦600)", "From Mokola to Dugbe (₦200)"],
    ojoo_challenge: ["Take Iwo Road (₦400)", "From Iwo Road to Challenge (₦700)"],
    ojoo_orita_merin: ["Take Iwo Road (₦400)", "From Iwo Road to Orita Meerin (₦400)"],
    ojoo_apata: ["Take Iwo Road (₦400)", "From Iwo Road to Apata (₦800)"],
    ojoo_ring_road: ["Take Iwo Road (₦400)", "From Iwo Road to Ring Road (₦600)"],

    // From Iwo Road
    iwo_road_ojoo: "₦400",
    iwo_road_university_of_ibadan: "₦500",
    iwo_road_the_polytechnic_ibadan: "₦500",
    iwo_road_bodija: "₦400",
    iwo_road_mokola: "₦500",
    iwo_road_dugbe: "₦600",
    iwo_road_challenge: "₦700",
    iwo_road_orita_merin: "₦400",
    iwo_road_apata: "₦800",
    iwo_road_ring_road: "₦600",

    // From Bodija
    bodija_sango: "₦400",
    bodija_mokola: "₦300",
    bodija_university_of_ibadan: "₦300",
    bodija_the_polytechnic_ibadan: "₦300",
    bodija_ojoo: "₦400",
    bodija_iwo_road: "₦400",
    bodija_dugbe: "₦400",
    bodija_challenge: ["Take Mokola (₦300)", "From Mokola to Challenge (₦500)"],
    bodija_orita_merin: "₦400",
    bodija_apata: ["Take Dugbe (₦400)", "From Dugbe to Apata (₦400)"],
    bodija_ring_road: ["Take Mokola (₦300)", "From Mokola to Ring Road (₦400)"],

    // From Orita Meerin
    orita_meerin_sango: "₦400",
    orita_meerin_mokola: "₦300",
    orita_meerin_dugbe: "₦300",
    orita_meerin_challenge: "₦400",
    orita_meerin_iwo_road: "₦400",
    orita_meerin_bodija: "₦400",
    orita_meerin_the_polytechnic_ibadan: "₦400",
    orita_meerin_university_of_ibadan: ["Take Mokola (₦300)", "From Mokola to UI (₦500)"],
    orita_meerin_ojoo: ["Take Iwo Road (₦400)", "From Iwo Road to Ojoo (₦400)"],
    orita_meerin_apata: ["Take Dugbe (₦300)", "From Dugbe to Apata (₦400)"],
    orita_meerin_ring_road: "₦400",

    // From Apata
    apata_dugbe: "₦400",
    apata_challenge: "₦400",
    apata_ring_road: "₦300",
    apata_iwo_road: "₦800",
    apata_mokola: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)"],
    apata_sango: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Sango (₦200)"],
    apata_bodija: ["Take Dugbe (₦400)", "From Dugbe to Bodija (₦400)"],
    apata_orita_merin: ["Take Dugbe (₦400)", "From Dugbe to Orita Meerin (₦300)"],
    apata_university_of_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to UI (₦500)"],
    apata_the_polytechnic_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    apata_ojoo: ["Take Iwo Road (₦800)", "From Iwo Road to Ojoo (₦400)"],

    // From Ring Road
    ring_road_challenge: "₦300",
    ring_road_dugbe: "₦300",
    ring_road_apata: "₦300",
    ring_road_mokola: "₦400",
    ring_road_orita_merin: "₦400",
    ring_road_iwo_road: "₦600",
    ring_road_sango: ["Take Mokola (₦400)", "From Mokola to Sango (₦200)"],
    ring_road_bodija: ["Take Mokola (₦400)", "From Mokola to Bodija (₦300)"],
    ring_road_university_of_ibadan: ["Take Mokola (₦400)", "From Mokola to UI (₦500)"],
    ring_road_the_polytechnic_ibadan: ["Take Mokola (₦400)", "From Mokola to Poly Ibadan (₦200)"],
    ring_road_ojoo: ["Take Iwo Road (₦600)", "From Iwo Road to Ojoo (₦400)"]
};

const Bus = {

    sango_iwo_road: "₦500",
    sango_mokola: "₦200",
    sango_orita_merin: "₦400",
    sango_bodija: "₦400",
    sango_ojoo: "₦700",
    sango_the_polytechnic_ibadan: "₦200",
    sango_university_of_ibadan: "₦300",
    sango_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    sango_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    sango_apata: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)", "From Challenge to Apata (₦400)"],
    sango_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    challenge_mokola: "₦500",
    challenge_iwo_road: "₦700",
    challenge_ring_road: "₦300",
    challenge_dugbe: "₦400",
    challenge_university_of_ibadan: ["Take Mokola (₦500)", "From Mokola to University of Ibadan (₦500)"],
    challenge_sango: ["Take Mokola (₦500)", "From Mokola to Sango (₦200)"],
    challenge_apata: "₦400",
    challenge_bodija: ["Take Mokola (₦500)", "From Mokola to Bodija (₦300)"],
    challenge_ojoo: ["Take Iwo Road (₦700)", "From Iwo Road to Ojoo (₦400)"],
    challenge_the_polytechnic_ibadan: ["Take Mokola (₦500)", "From Mokola to Poly Ibadan (₦200)"],
    challenge_orita_meerin: "₦400",

    mokola_sango: "₦200",
    iwo_road_sango: "₦500",


    // From Mokola
    mokola_dugbe: "₦200",
    mokola_challenge: "₦500",
    mokola_university_of_ibadan: "₦500",
    mokola_the_polytechnic_ibadan: "₦200",
    mokola_ojoo: "₦600",
    mokola_iwo_road: "₦500",
    mokola_bodija: "₦300",
    mokola_orita_merin: "₦300",
    mokola_apata: ["Take Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    mokola_ring_road: "₦400",

    // From Dugbe
    dugbe_mokola: "₦200",
    dugbe_sango: ["Take Mokola (₦200)", "From Mokola to Sango (₦200)"],
    dugbe_challenge: "₦400",
    dugbe_university_of_ibadan: ["Take Mokola (₦200)", "From Mokola to UI (₦500)"],
    dugbe_the_polytechnic_ibadan: ["Take Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    dugbe_ojoo: ["Take Mokola (₦200)", "From Mokola to Ojoo (₦600)"],
    dugbe_iwo_road: "₦600",
    dugbe_bodija: "₦400",
    dugbe_orita_merin: "₦300",
    dugbe_apata: "₦400",
    dugbe_ring_road: "₦300",

    // From University of Ibadan (UI)
    university_of_ibadan_sango: "₦300",
    university_of_ibadan_mokola: "₦500",
    university_of_ibadan_the_polytechnic_ibadan: "₦200",
    university_of_ibadan_ojoo: "₦300",
    university_of_ibadan_iwo_road: "₦500",
    university_of_ibadan_bodija: "₦300",
    university_of_ibadan_dugbe: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)"],
    university_of_ibadan_challenge: ["Take Mokola (₦500)", "From Mokola to Challenge (₦500)"],
    university_of_ibadan_orita_merin: ["Take Mokola (₦500)", "From Mokola to Orita Meerin (₦300)"],
    university_of_ibadan_apata: ["Take Mokola (₦500)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    university_of_ibadan_ring_road: ["Take Mokola (₦500)", "From Mokola to Ring Road (₦400)"],

    // From The Polytechnic Ibadan
    the_polytechnic_ibadan_sango: "₦200",
    the_polytechnic_ibadan_mokola: "₦200",
    the_polytechnic_ibadan_university_of_ibadan: "₦200",
    the_polytechnic_ibadan_ojoo: "₦400",
    the_polytechnic_ibadan_iwo_road: "₦500",
    the_polytechnic_ibadan_bodija: "₦300",
    the_polytechnic_ibadan_dugbe: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)"],
    the_polytechnic_ibadan_challenge: ["Take Mokola (₦200)", "From Mokola to Challenge (₦500)"],
    the_polytechnic_ibadan_orita_merin: "₦400",
    the_polytechnic_ibadan_apata: ["Take Mokola (₦200)", "From Mokola to Dugbe (₦200)", "From Dugbe to Apata (₦400)"],
    the_polytechnic_ibadan_ring_road: ["Take Mokola (₦200)", "From Mokola to Ring Road (₦400)"],

    // From Ojoo
    ojoo_sango: "₦700",
    ojoo_university_of_ibadan: "₦300",
    ojoo_the_polytechnic_ibadan: "₦400",
    ojoo_iwo_road: "₦400",
    ojoo_bodija: "₦400",
    ojoo_mokola: "₦600",
    ojoo_dugbe: ["Take Mokola (₦600)", "From Mokola to Dugbe (₦200)"],
    ojoo_challenge: ["Take Iwo Road (₦400)", "From Iwo Road to Challenge (₦700)"],
    ojoo_orita_merin: ["Take Iwo Road (₦400)", "From Iwo Road to Orita Meerin (₦400)"],
    ojoo_apata: ["Take Iwo Road (₦400)", "From Iwo Road to Apata (₦800)"],
    ojoo_ring_road: ["Take Iwo Road (₦400)", "From Iwo Road to Ring Road (₦600)"],

    // From Iwo Road
    iwo_road_ojoo: "₦400",
    iwo_road_university_of_ibadan: "₦500",
    iwo_road_the_polytechnic_ibadan: "₦500",
    iwo_road_bodija: "₦400",
    iwo_road_mokola: "₦500",
    iwo_road_dugbe: "₦600",
    iwo_road_challenge: "₦700",
    iwo_road_orita_merin: "₦400",
    iwo_road_apata: "₦800",
    iwo_road_ring_road: "₦300",

    // From Bodija
    bodija_sango: "₦400",
    bodija_mokola: "₦300",
    bodija_university_of_ibadan: "₦300",
    bodija_the_polytechnic_ibadan: "₦300",
    bodija_ojoo: "₦400",
    bodija_iwo_road: "₦400",
    bodija_dugbe: "₦400",
    bodija_challenge: ["Take Mokola (₦300)", "From Mokola to Challenge (₦500)"],
    bodija_orita_merin: "₦400",
    bodija_apata: ["Take Dugbe (₦400)", "From Dugbe to Apata (₦400)"],
    bodija_ring_road: ["Take Mokola (₦300)", "From Mokola to Ring Road (₦400)"],

    // From Orita Meerin
    orita_merin_sango: "₦400",
    orita_merin_mokola: "₦300",
    orita_merin_dugbe: "₦300",
    orita_merin_challenge: "₦400",
    orita_merin_iwo_road: "₦400",
    orita_merin_bodija: "₦400",
    orita_merin_the_polytechnic_ibadan: "₦400",
    orita_merin_university_of_ibadan: ["Take Mokola (₦300)", "From Mokola to UI (₦500)"],
    orita_merin_ojoo: ["Take Iwo Road (₦400)", "From Iwo Road to Ojoo (₦400)"],
    orita_merin_apata: ["Take Dugbe (₦300)", "From Dugbe to Apata (₦400)"],
    orita_merin_ring_road: "₦400",

    // From Apata
    apata_dugbe: "₦400",
    apata_challenge: "₦400",
    apata_ring_road: "₦300",
    apata_iwo_road: "₦800",
    apata_mokola: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)"],
    apata_sango: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Sango (₦200)"],
    apata_bodija: ["Take Dugbe (₦400)", "From Dugbe to Bodija (₦400)"],
    apata_orita_merin: ["Take Dugbe (₦400)", "From Dugbe to Orita Meerin (₦300)"],
    apata_university_of_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to UI (₦500)"],
    apata_the_polytechnic_ibadan: ["Take Dugbe (₦400)", "From Dugbe to Mokola (₦200)", "From Mokola to Poly Ibadan (₦200)"],
    apata_ojoo: ["Take Iwo Road (₦800)", "From Iwo Road to Ojoo (₦400)"],

    // From Ring Road
    ring_road_challenge: "₦300",
    ring_road_dugbe: "₦300",
    ring_road_apata: "₦300",
    ring_road_mokola: "₦400",
    ring_road_orita_merin: "₦400",
    ring_road_iworoad: "₦600",
    ring_road_sango: ["Take Mokola (₦400)", "From Mokola to Sango (₦200)"],
    ring_road_bodija: ["Take Mokola (₦400)", "From Mokola to Bodija (₦300)"],
    ring_road_university_of_ibadan: ["Take Mokola (₦400)", "From Mokola to UI (₦500)"],
    ring_road_the_polytechnic_ibadan: ["Take Mokola (₦400)", "From Mokola to Poly Ibadan (₦200)"],
    ring_road_ojoo: ["Take Iwo Road (₦600)", "From Iwo Road to Ojoo (₦400)"]
};
function chooseTransport(choice) {
    checkfare(choice)
}

function checkfare(choice) {

    if (!choice) {
        let selectedRadio = document.querySelector('input[type="radio"]:checked');
        if (selectedRadio) {
            choice = selectedRadio.value;
        }
    }

    let to = document.getElementById("to-location").value.trim().toLowerCase().replace(/\s+/g, "_");
    let from = document.getElementById("from-location").value.trim().toLowerCase().replace(/\s+/g, "_");
    let result = document.getElementById("fare-result");

    let route = from + "_" + to;
    let fare;

    if (choice === "Bus") {
        fare = Bus[route];
    } else if (choice === "Bike") {
        fare = Bike[route];
    } else if (choice === "Keke") {
        fare = Maruwa[route];
    } else if (choice === "Taxi") {
        fare = Taxi[route];
    }

    result.replaceChildren();

    if (!fare) {
        const message = document.createElement("span");
        message.className = "fare-step";
        message.textContent = "No route available";
        result.appendChild(message);
        return;
    }

    const steps = Array.isArray(fare) ? fare : [fare];
    steps.forEach((step) => {
        const message = document.createElement("span");
        message.className = "fare-step";
        message.textContent = step;
        result.appendChild(message);
    });
}
 console.log("Choice:", choice);
    console.log("Route looking for:", route);