import image1 from "../../public/assets/img/portfolio/house-construction.webp";
import building_architecture1 from "../../public/assets/img/service/building-architecture1.webp";
import building_architecture2 from "../../public/assets/img/service/building-architecture2.webp";
import image2 from "../../public/assets/img/portfolio/flooring.webp";
import flooring1 from "../../public/assets/img/service/flooring1.webp";
import flooring2 from "../../public/assets/img/service/flooring2.webp";
import image3 from "../../public/assets/img/portfolio/plumbing.webp";
import plumbing1 from "../../public/assets/img/service/plumbing1.webp";
import plumbing2 from "../../public/assets/img/service/plumbing2.webp";
import image4 from "../../public/assets/img/portfolio/electrical-work.webp";
import electrical1 from "../../public/assets/img/service/electrical1.webp";
import electrical2 from "../../public/assets/img/service/electrical2.webp";
import image5 from "../../public/assets/img/portfolio/foundation-repairing.webp";
import foundation1 from "../../public/assets/img/service/foundation1.webp";
import foundation2 from "../../public/assets/img/service/foundation2.webp";
import image6 from "../../public/assets/img/portfolio/house-construction.webp";
import renovation1 from "../../public/assets/img/service/renovation1.webp";
import renovation2 from "../../public/assets/img/service/renovation2.webp";

const servicesData = [
    {
        id: 'building-architecture',
        // icon: <i className="flaticon-project"></i>,
        icon: <i className="fas fa-building"></i>,
        title: 'Building Architecture',
        description: 'Our interior design services transform spaces with innovative concepts, tailored aesthetics, and functional layouts that reflect your unique style.',
        number: '1',
        image: image1,
        image1:building_architecture1,
        image2:building_architecture2,
    },
    {
        id: 'flooring-installation',
        icon: <i className="fas fa-th-large"></i>,
        title: 'Flooring Installation',
        description: 'We provide expert flooring installation services, ensuring high-quality materials and precise craftsmanship for a beautiful and durable finish in your space.',
        number: '2',
        image: image2,
        image1:flooring1,
        image2:flooring2,

    },
    {
        id: 'plumbing-contracter',
        icon: <i className="fas fa-faucet"></i>,
        title: 'Plumbing Contracter',
        description: 'We provide expert flooring installation services, ensuring high-quality materials and precise craftsmanship for a beautiful and durable finish in your space.',
        number: '3',
        image: image3,
        image1:plumbing1,
        image2:plumbing2,
    },
    {
        id: 'electrical-work',
        icon: <i className="fas fa-lightbulb"></i>,
        title: 'Electrical Work',
        description: 'We provide expert flooring installation services, ensuring high-quality materials and precise craftsmanship for a beautiful and durable finish in your space.',
        number: '4',
        image: image4,
        image1: electrical1,
        image2: electrical2,
    },
    {
        id: 'foundation-repair',
        icon: <i className="fas fa-house-crack"></i>,
        title: 'Foundation Repair',
        description: 'Our team of seasoned consultants collaborates closely',
        number: '5',
        image: image5,
        image1: foundation1,
        image2: foundation2,
    },
    {
        id: 'house-renovation',
        icon: <i className="fas fa-house-circle-check"></i>,
        title: 'House Renovation',
        description: 'We provide expert flooring installation services, ensuring high-quality materials and precise craftsmanship for a beautiful and durable finish in your space.',
        number: '6',
        image: image6,
        image1: renovation1,
        image2: renovation2,
    },
    {
        id: 'construction-planning',
        icon: <i className="fas fa-drafting-compass"></i>,
        title: 'Construction Planning',
        description: 'This can involve orientation for new hires, skill development,',
        number: '7',
        image: image6,
        image1:building_architecture1,
        image2:building_architecture2,
    },
];

export default servicesData;