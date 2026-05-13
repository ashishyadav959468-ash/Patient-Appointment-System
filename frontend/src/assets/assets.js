import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.png'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'General physician',
         image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]


export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Ashutosh Shukla',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Ashutosh Shukla is a qualified General Physician, holding an MBBS degree. With a strong foundation in general medicine, he is dedicated to providing comprehensive healthcare for patients of all ages. His approach emphasizes accurate diagnosis, preventive care, and personalized treatment plans to ensure optimal well-being.',
        fees: 400,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Bindu Garg',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Bindu Gargis a qualified Gynecologist, holding an MBBS degree.Dr. Bindu Garg is praised for her empathetic care, clear communication, and precision in handling complex cases like ectopic pregnancies and fibroid surgeries.',
        fees: 199,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Manish V. Gautam',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Manish V. Gautam is a qualified  Dermatologist, holding an MBBS degree.Dr. Gautam is known for his precise diagnosis, empathetic care, and effective treatment plans. Patients appreciate his attention to detail and commitment to long-term skin health.',
        fees: 500,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Ankur Sethi',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Ankur Sethi is a qualified Pediatricians, holding an MBBS degree.Dr. Ankur Sethi is known for his calm demeanor, clear communication with parents, and holistic approach to child health. Families appreciate his ability to make children feel safe and heard.',
        fees: 600,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Pooja Mehta',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Pooja Mehta is a qualified Neurologist, holding an MBBS degree.Dr. Pooja Mehta is known for her calm, analytical approach and clear communication. Patients appreciate her thorough evaluations and personalized treatment plans for complex neurological conditions.Specializes In Headache and migraine management, Sleep disorders and cognitive decline, Stroke and neurorehabilitation etc.',
        fees: 700,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Praveen Gupta',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience:'3 years',
        about:'Dr. Praveen Gupta is a qualified Neurologist, holding an MBBS degree.Dr. Praveen Gupta is known for his decisive clinical judgment and compassionate care. His ability to simplify complex neurological conditions makes him a favorite among patients and caregivers alike.Specializes In Headache and migraine management, Sleep disorders and cognitive decline, Stroke and neurorehabilitation etc.',
        fees: 800,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Mohan Singh',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Mohan Singh is a qualified General physician, holding an MBBS degree.Dr. Mohan Singh has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 300,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Rakesh Sinha',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Rakesh Sinha is a qualified Gynecologist, holding an MBBS degree. Dr. Rakesh Sinha  is praised for her empathetic care, clear communication, and precision in handling complex cases like ectopic pregnancies and fibroid surgeries.',
        fees: 900,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Shrilata Trasi',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Shrilata Trasi is a qualified Dermatologist, holding an MBBS degree. Dr. Shrilata Trasi is known for his precise diagnosis, empathetic care, and effective treatment plans. Patients appreciate his attention to detail and commitment to long-term skin health.',
        fees: 450,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Bilal Khan',
        image: doc10,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Bilal Khan is a qualified Pediatricians, holding an MBBS degree.Dr. Bilal Khan is known for his calm demeanor, clear communication with parents, and holistic approach to child health. Families appreciate his ability to make children feel safe and heard.',
        fees: 800,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Neera Chaudhary',
        image: doc11,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Neera Chaudhary is a qualified Neurologist, holding an MBBS degree.Dr. Neera Chaudhary is known for her calm, analytical approach and clear communication. Patients appreciate her thorough evaluations and personalized treatment plans for complex neurological conditions.Specializes In Headache and migraine management, Sleep disorders and cognitive decline, Stroke and neurorehabilitation etc.',
        fees: 350,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Dinesh Nayak',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Dinesh Nayak is a qualified Neurologist, holding an MBBS degree.Dr. Dinesh Nayakis known for her calm, analytical approach and clear communication. Patients appreciate her thorough evaluations and personalized treatment plans for complex neurological conditions.Specializes In Headache and migraine management, Sleep disorders and cognitive decline, Stroke and neurorehabilitation etc.',
        fees: 230,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Mainak Malhotra',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Mainak Malhotra is a qualified General Physician, holding an MBBS degree. With a strong foundation in general medicine, he is dedicated to providing comprehensive healthcare for patients of all ages. His approach emphasizes accurate diagnosis, preventive care, and personalized treatment plans to ensure optimal well-being.',
        fees: 800,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Hrishikesh Pai',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Hrishikesh Pai is a qualified Gynecologist, holding an MBBS degree.Dr. Hrishikesh Pai is praised for her empathetic care, clear communication, and precision in handling complex cases like ectopic pregnancies and fibroid surgeries.',
        fees: 900,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. Shefali Trasi-Nerurkar',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Shefali Trasi-Nerurkar is a qualified Dermatologist, holding an MBBS degree.Dr. Shefali Trasi-Nerurkar is known for his precise diagnosis, empathetic care, and effective treatment plans. Patients appreciate his attention to detail and commitment to long-term skin health.',
        fees: 1000,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Thane'
        }
    },
]