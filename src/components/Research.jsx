"use client";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Filter, FileText, Mic2, 
  BookOpen, Lightbulb, Award, CheckCircle2,
  ScanFace, BrainCircuit, BarChart3, Map,
  Sparkles, ArrowUpRight, Hash, Database, Globe, Building2, ShieldCheck, Clock, FlaskConical, PieChart
} from "lucide-react";
import { cn } from "@/lib/utils";

const containerVariant = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const researchData = [
  {
    id: "fp1", type: "project", year: 2024, title: "Development of Coal Quality Exploration Technique",
    details: "Funded by Ministry of Coal (₹103.4 Lakhs, Completed)", role: "Project Coordinator",
    status: "Completed", amount: "₹103.4L", color: "emerald"
  },
  {
    id: "fp2", type: "project", year: 2025, title: "Indigenous Development of NIR Spectroscope",
    details: "Funded by Ministry of Coal (₹110.75 Lakhs, Ongoing)", role: "Project Coordinator",
    status: "Ongoing", amount: "₹110.75L", color: "amber"
  },
  { type: "journal", year: 2025, tags: ["SCI"], topics: ["Deep Learning", "Hyperspectral", "Coal"], fullText: "Hira, S., Chandak, M. B., Sakhre, D. K., & Sahoo, L. K. (2025). Development of coal quality exploration technique based on convolutional neural network and hyperspectral imaging. International Journal of Oil, Gas and Coal Technology, 37(2), 203-234." },
  { type: "journal", year: 2022, tags: ["SCI", "Scopus"], topics: ["ETL", "Data Mining", "Modeling"], fullText: "S. Hira, Dr. P. S. Deshpande, “Automated heuristic based Context Dependent ETL Process to Generate Multidimensional Model for Tabular Data”. Concurrency and Computation. November-2022. https://doi.org/10.1002/cpe.7459." },
  { type: "journal", year: 2021, tags: ["SCI", "Scopus"], topics: ["Bioinformatics", "ML", "Feature Selection"], fullText: "Hira, S., Bai, A. A Novel Map Reduced Based Parallel Feature Selection and Extreme Learning for Micro Array Cancer Data Classification. Wireless Pers Commun (2021). https://doi.org/10.1007/s11277-021-09196-3." },
  { type: "journal", year: 2021, tags: ["SCI"], topics: ["Deep Learning", "Education Data"], fullText: "Bai, Anita, and Swati Hira. \"An intelligent hybrid deep belief network model for predicting students employability.\" Soft Computing 25.14 (2021): 9241-9254." },
  { type: "journal", year: 2020, tags: ["SCI", "Scopus"], topics: ["Healthcare", "CNN", "COVID-19"], fullText: "Hira, Swati, Anita Bai, and Sanchit Hira. \"An automatic approach based on CNN architecture to detect Covid-19 disease from chest X-ray images.\" Applied Intelligence (2020): 1-26." },
  { type: "journal", year: 2017, tags: ["SCI", "Scopus"], topics: ["Climate Data", "Data Mining"], fullText: "Anita Bai, Swati Hira, Dr. P. S. Deshpande, “Recurrence based Interrelationship Identification of Climate Data”, Discrete dynamics in nature and society, 19 July 2017." },
  { type: "journal", year: 2016, tags: ["SCI", "Scopus"], topics: ["Time Series", "Socio-Economic"], fullText: "Swati Hira, Dr. P. S. Deshpande, “Mining Precise Cause-effect rules in large time series data of socio-economic indicators”, Springer Plus, September 2016." },
  { type: "journal", year: 2020, tags: ["Web of Science"], topics: ["Business Intelligence", "Industrial"], fullText: "Kher, Anupam Anant, and Swati Hira. \"An Approach to Identify Product Purchase Processing Time by Applying Business Intelligence in Steel Coated production.\" Bioscience Biotechnology Research Communications (Special issue) Volume 13, Issue 12, 2020 (Dec 2020 issue)." },
  { type: "journal", year: 2024, tags: ["Scopus"], topics: ["Bioinformatics", "Ensemble Learning"], fullText: "Anita Bai, Swati Hira, International Journal of Data Analysis Techniques and Strategies, Micro array cancer classification using feature extraction based Ensemble Learning Method, Forthcoming Article, and paper in press. https://www.inderscience.com/info/ingeneral/forthcoming.php?jcode=ijdats." },
  { type: "journal", year: 2016, tags: ["Web of Science", "Scopus"], topics: ["Data Modeling", "Database"], fullText: "Swati Hira, Anita Bai, Dr. P. S. Deshpande,” Designing Multidimensional Model From Relational Schema”, International Journal of Advanced and Applied Sciences, April, 2016." },
  { type: "journal", year: 2016, tags: ["Web of Science", "Scopus"], topics: ["Factor Analysis", "Economics"], fullText: "Anita Bai, Swati Hira, Dr. P. S. Deshpande, “Economic Evaluation of world cities based on factor Analysis”, Journal of Advanced and Applied Sciences, May, 2016." },
  { type: "journal", year: 2020, tags: ["Web of Science"], topics: ["COVID-19", "ARIMA", "Forecasting"], fullText: "Swati Hira, An Approach to Predict Coronavirus Disease (COVID-19) in India Using ARIMA Model, Bioscience Biotechnology Research Communications (Special issue) Volume 13, Issue 12, 2020." },
  { type: "journal", year: 2019, tags: ["Scopus"], topics: ["Speech Processing", "Emotion AI", "NLP"], fullText: "Dipika Ramchandani, VinuthnaAlla, ShyamaliNandanwar, Swati Hira, An Ensemble approach to Identify Hindi Speech Emotions, Journal of Advance Research in Dynamical and Control Systems, Vol, 11, Issue-05,2019." },
  { type: "journal", year: 2018, tags: ["Scopus"], topics: ["Cybersecurity", "Network"], fullText: "Swati Hira, Samir Ajani, Pratibha Kokardikar, ShubhangiNeware, “IPV4 and IPV6 Based Hybrid Approach for Spam and Virus Detection”, International Journal of Engineering and Technology, 7 (2.4), 2018." },
  { type: "journal", year: 2018, tags: ["Scopus"], topics: ["Agriculture", "Data Analysis"], fullText: "Swati Hira, Anita Bai, Estimating the difference of agriculture productivity in ASIAN regions, 7 (2.4), 2018." },
  { type: "journal", year: 2012, tags: [], topics: ["Data Modeling"], fullText: "Swati Hira, Dr. P. S. Deshpande, “Intelligent Multidimensional Modeling”, Global Science and Technology Forum, Singapore, 2012, JoC Vol.2 No.3." },
  { type: "journal", year: 2015, tags: [], topics: ["Economics", "Analytics"], fullText: "Anita Bai, Swati Hira, Renuka Gowardhan, P.S. Deshpande, “ The Impact of Economic Parameters on Government Total Expenditure in 5 Richest Countries”, Australian Journal of Basic and Applied Sciences, Vol 9(6), Pages: 77-82, Jordan 2015." },
  { type: "journal", year: 2015, tags: [], topics: ["Economics", "Ranking Model"], fullText: "Anita Bai, Swati Hira, Dr. P. S. Deshpande,” An Estimation Model to Evaluate Country Economic Rank”, International Journal of Information Processing (IJIP), November, 2015." },
  { type: "journal", year: 2015, tags: [], topics: ["Agriculture", "Productivity"], fullText: "Swati Hira, Dr. P. S. Deshpande,” A Multidimensional Approach to Analyze Agriculture Productivity”, International Journal of Information Processing (IJIP), December, 2015." },
  { type: "conference", year: 2025, tags: ["Scopus", "Springer"], topics: ["Soil Classification", "Hyperspectral", "CNN"], fullText: "Hira, S., Chondekar, S., & Modanwal, R. (2025). Multi-branch spectral-spatial CNN and diffusion-based 3D autoencoder for soil classification using hyperspectral imaging. In 10th International Conference on Computer Vision and Image Processing (CVIP 2025), IIT Ropar, India, December 10–13." },
  { type: "conference", year: 2025, tags: ["Springer LNEE"], topics: ["Medical Imaging", "Diffusion Models"], fullText: "S. Jha, S. Hira, and D. Jha, “Contour-Guided Diffusion for Medical Image Synthesis,” in Proc. Paradigm Shifts in Communication, Embedded Systems, Machine Learning and Signal Processing (PCEMS‑2025), organized by VNIT Nagpur, Nov. 6–7, 2025." },
  { type: "conference", year: 2025, tags: ["Springer LNEE"], topics: ["Healthcare", "XAI", "ECG"], fullText: "V. Rathod, O. Kavhale, A. Timble, and S. Hira, “Clinician-Centered Explainable Multimodal Model for Heart-Disease Risk and ECG Abnormality Detection,” in Proc. PCEMS‑2025, organized by VNIT Nagpur, Nov. 6–7, 2025." },
  { type: "conference", year: 2025, tags: ["Springer LNEE"], topics: ["Renewable Energy", "Blockchain", "zk-SNARKs"], fullText: "K. Satone, S. Hira, and A. Shewale, “Cross-Border Renewable Energy Tracking Using zk-SNARKs,” in Proc. PCEMS‑2025, organized by VNIT Nagpur, Nov. 6–7, 2025." },
  { type: "conference", year: 2025, tags: ["IEEE Xplore"], topics: ["Satellite Imaging", "Water Management"], fullText: "Swati Hira, Tanishq Parihar, “Digital Approach to Rainwater Harvesting using Satellite Imaging”, ICCCNT2025 Conference, IIT Indore 6-10 July 2025, to be published in IEEE Xplore Digital Library." },
  { type: "conference", year: 2025, tags: ["IEEE Xplore"], topics: ["Agentic AI", "Weather Data"], fullText: "Swati Hira, Nishat Ansari, “An Agentic AI Application for Reasoning Over Weather Data”, ICCCNT2025 Conference, IIT Indore 6-10 July 2025, to be published in IEEE Xplore Digital Library." },
  { type: "conference", year: 2025, tags: ["IIT Roorkee"], topics: ["Audio AI", "Healthcare"], fullText: "Swati Hira, An Innovative Deep Neural Network-Based Method for Automated Cough Recognition and Diagnosis, 13th International Conference SocPros 2025, 24-26 Feb 2025, IIT Roorkee." },
  { type: "conference", year: 2024, tags: ["CSIR-CSIO"], topics: ["Coal Quality", "Hyperspectral"], fullText: "Swati Hira et. all, An application of Hyperspectral imaging in prediction of coal quality parameters, 47th Optical Society of India Symposium, CSIR-CSIO Chandigarh, OPTOIn- 23rd to 25th October 2024." },
  { type: "conference", year: 2024, tags: ["CRM 2024"], topics: ["Agriculture", "Classification"], fullText: "Anuj Pophali, Arun Bhangdiya, Varad Bhagalkar, Prathmesh Sharma, Swati Hira, “Medicinal Leaves Classification Using Hyperspectral Imaging”, 2nd Congress on Control, Robotics, and Mechatronics (CRM 2024) February 03-04, 2024." },
  { type: "conference", year: 2023, tags: ["ACT 2023"], topics: ["Optimization", "Routing"], fullText: "Swati Hira, Shubhangi Neware, “Optimizing Transport Routing using Travelling Salesman Problem”, 14th International Conference on Advances in Computing, Control, and Telecommunication Technologies, ACT 2023, 2023, 2023-June, pp. 968–972." },
  { type: "conference", year: 2023, tags: ["ACT 2023"], topics: ["IoT", "Smart Home"], fullText: "Hira, S, Mishra, S.K., Dahiwale, K.K., Shende, V.S., “A Novel Approach to Operate Appliances: Remotely Enabled Communication System”, 14th International Conference on Advances in Computing, Control, and Telecommunication Technologies, ACT 2023, 2023, 2023-June, pp. 973–979." },
  { type: "conference", year: 2012, tags: ["IDRBT"], topics: ["Data Mining", "Economics"], fullText: "Swati Hira, Dr. P. S. Deshpande,” Analysis Of Various Economic Parameters Using Multidimensional Analysis And Data Mining”, IDRBT Doctoral Colloquium , Hyderabad, Dec 2012." },
  { type: "conference", year: 2012, tags: ["IEEE"], topics: ["Cybersecurity"], fullText: "Swati Hira, Priyanka Garg, S. Chaudhari, S.S. Tomar, A. Rawat, ”High Throughput Multilevel Anti spam Antivirus and Email Setup with IPV4 and IPV6 Support” , IEEE Computer Society 4th National Conference on Information and Software Engineering , Chennai, Mar., 9-10, 2012." },
  { type: "conference", year: 2016, tags: ["Visakhapatnam"], topics: ["Economics", "Analytics"], fullText: "Swati Hira, Anita Bai, Dr. P. S. Deshpande,” Estimating the Similarities of G7 Countries using Economic Parameters”, 3rd International Conference on Information System Design and Intelligent Application-2016, January 8-9, 2016, Visakhapatnam." },
  { type: "conference", year: 2015, tags: ["Elsevier"], topics: ["Agriculture", "Modeling"], fullText: "Swati Hira, Dr. P. S. Deshpande,” Data Analysis using Multidimensional Modeling, Statistical Analysis and Data Mining on Agriculture Parameters”, Elsevier Procedia Computer Science, Vol (54), pp 431-439, 2015." },
  { type: "conference", year: 2015, tags: ["Elsevier"], topics: ["Economics", "Analytics"], fullText: "Anita Bai, Swati Hira, Dr. P. S. Deshpande,” An Application of Factor Analysis in the Evaluation of Country Economic Rank”, Elsevier Procedia Computer Science, Vol (54), pp 311-317, 2015." },
  { type: "book", year: 2023, tags: ["IoS Press"], topics: ["Image Processing", "Algorithms"], fullText: "Hira, Swati, et al (2023). \"Sudoku Solver: A Comparative Study of Different Algorithms and Image Processing Techniques”, Applied Mathematics, Modeling and Computer Simulation. Vollume 42. Pages 1186-1195. Doi: 10.3233/ATDE231062. IoS Press" },
  { type: "book", year: 2024, tags: ["Elsevier"], topics: ["Smart Grid", "EV", "Energy"], fullText: "Hira, S., & Hira, S. (2024). Smart energy management using vehicle-to-vehicle and vehicle-to-everything. In Artificial Intelligence-Empowered Modern Electric Vehicles in Smart Grid Systems (pp. 253-290). Elsevier." },
  { type: "patent", year: 2024, tags: ["Published"], topics: ["Hyperspectral", "Coal"], fullText: "A system and method for Determining Quality parameters of coal Sample using Hyperspectral Imaging. (202421102985)" },
  { type: "patent", year: 2021, tags: ["Granted"], topics: ["Healthcare", "Data Mgmt"], fullText: "A System and Method for Managing Patient Health Information (202121047395)" },
  { type: "patent", year: 2020, tags: ["Published"], topics: ["VR", "Training"], fullText: "Virtual Reality-Assisted Training System (202021049277)" },
  { type: "patent", year: 2022, tags: ["Published"], topics: ["IoT", "Agriculture"], fullText: "Communication System for Agriculture Appliances (202221053439)" },
  { type: "patent", year: 2023, tags: ["Published"], topics: ["Hyperspectral", "Agriculture"], fullText: "Hyperspectral Method for Predicting Fruit Sugar Content (202321016546)" },
  { type: "patent", year: 2023, tags: ["Published"], topics: ["IoT", "Safety"], fullText: "Snake Detection Alarm System (202321029211)" }
];

const interests = [
  { icon: <ScanFace className="text-blue-400" />, title: "Hyperspectral Imaging", sub: "Image Processing" },
  { icon: <BrainCircuit className="text-purple-400" />, title: "Machine Learning", sub: "Deep Learning Models" },
  { icon: <BarChart3 className="text-emerald-400" />, title: "Multidimensional", sub: "Time Series Modeling" },
  { icon: <Map className="text-amber-400" />, title: "Spatial Data Mining", sub: "Geospatial Analysis" },
];

const reviewerRoles = [
  "IEEE Access", "Journal of Intelligent and Fuzzy Systems", 
  "Computers in Biology and Medicine", "Knowledge-Based Systems", 
  "Scientific Reports", "Journal of Supercomputing"
];

const InterestCard = ({ icon, title, sub }) => (
  <motion.div 
    variants={itemVariant}
    className="group relative p-6 rounded-2xl bg-[#0f1623] border border-white/5 hover:border-blue-500/30 transition-all overflow-hidden hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-125 duration-500">
      {React.cloneElement(icon, { size: 64 })}
    </div>
    
    <div className="relative z-10 flex flex-col gap-3">
      <div className="p-3 w-fit rounded-lg bg-blue-500/10 text-blue-400 group-hover:text-white group-hover:bg-blue-500 transition-colors duration-300">
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-100 leading-tight">{title}</h3>
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">{sub}</p>
      </div>
    </div>
  </motion.div>
);

const ProjectCard = ({ project }) => (
  <motion.div 
    variants={itemVariant}
    className={cn(
      "relative p-8 rounded-3xl border overflow-hidden group transition-all duration-300",
      project.color === 'emerald' 
        ? "bg-[#0f1623] border-emerald-500/20 hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]" 
        : "bg-[#0f1623] border-amber-500/20 hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]"
    )}
  >
    <div className="flex flex-col h-full justify-between relative z-10">
      <div className="flex justify-between items-start mb-6">
        <span className={cn(
          "px-3 py-1 text-[10px] uppercase font-bold rounded-full border tracking-widest",
          project.color === 'emerald' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"
        )}>
          {project.status}
        </span>
        <span className="text-2xl font-black text-white tracking-tighter">{project.amount}</span>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-white mb-2 leading-tight">{project.title}</h3>
        <p className="text-sm text-slate-400 font-medium border-l-2 border-slate-700 pl-3">{project.details}</p>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2">
         <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
            <Sparkles size={14} className="text-slate-400" />
         </div>
         <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{project.role}</span>
      </div>
    </div>
  </motion.div>
);

const TagBadge = ({ tag, isTopic }) => {
  if (isTopic) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-white/5 border border-white/5">
        <Hash size={9} className="opacity-50" />
        {tag}
      </span>
    );
  }
  
  let style = "bg-slate-700 text-slate-200";
  const t = tag.toLowerCase();
  
  if (t.includes('sci') || t.includes('web')) style = "bg-amber-500 text-black border-amber-600";
  else if (t.includes('scopus')) style = "bg-blue-600 text-white border-blue-500";
  else if (t.includes('granted')) style = "bg-emerald-500 text-white border-emerald-600";
  else if (t.includes('published')) style = "bg-cyan-600 text-white border-cyan-500";
  else if (t.includes('ieee') || t.includes('springer')) style = "bg-indigo-600 text-white border-indigo-500";

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border shadow-md ${style}`}>
      {tag}
    </span>
  );
};

const ListItem = ({ item, color }) => (
  <motion.div 
    variants={itemVariant}
    className="group relative pl-6 pr-4 py-5 bg-[#131b2c] border border-white/5 rounded-r-xl rounded-l-sm hover:bg-[#1a2336] transition-all duration-300 mb-3"
  >
    <div className={`absolute left-0 top-0 bottom-0 w-1 ${color} rounded-l-sm transition-all group-hover:w-1.5`} />

    <div className="flex flex-col md:flex-row gap-4 items-start">
      <div className="md:w-16 shrink-0 pt-1">
        <span className="text-lg font-bold text-slate-500 font-mono group-hover:text-white transition-colors">{item.year}</span>
      </div>

      <div className="flex-grow space-y-3">
        <p className="text-sm text-slate-300 leading-relaxed font-light group-hover:text-slate-100 transition-colors">
          {item.fullText}
        </p>

        <div className="flex flex-wrap gap-2 items-center">
           {item.tags?.map((tag, i) => <TagBadge key={`tag-${i}`} tag={tag} />)}
           
           {item.tags?.length > 0 && item.topics?.length > 0 && (
             <div className="h-4 w-px bg-white/10 mx-1" />
           )}
           
           {item.topics?.map((tag, i) => <TagBadge key={`topic-${i}`} tag={tag} isTopic={true} />)}
        </div>
      </div>
      
      <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity self-center">
        <div className="p-2 rounded-lg bg-white/5 text-white hover:bg-blue-600 transition-colors">
           <ArrowUpRight size={16} />
        </div>
      </div>
    </div>
  </motion.div>
);

const YearGroup = ({ year, items, color }) => (
  <motion.div 
    variants={containerVariant}
    initial="hidden"
    animate="visible"
    className="mb-10 last:mb-0"
  >
    <div className="flex items-center gap-4 mb-4">
      <h3 className="text-3xl font-black text-white/10">{year}</h3>
      <div className="h-px bg-white/5 flex-grow" />
    </div>
    
    <div>
      {items.map((item, i) => (
        <ListItem key={i} item={item} color={color} />
      ))}
    </div>
  </motion.div>
);

export default function Research() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortDesc, setSortDesc] = useState(true);

  const tabs = [
    { id: "all", label: "All Works", color: "bg-slate-500" },
    { id: "journal", label: "Journals", color: "bg-blue-500" },
    { id: "conference", label: "Conferences", color: "bg-purple-500" },
    { id: "book", label: "Books", color: "bg-orange-500" },
    { id: "patent", label: "Patents", color: "bg-emerald-500" },
  ];

  const groupedData = useMemo(() => {
    let data = researchData.filter(item => item.type !== 'project'); 
    
    if (activeTab !== "all") {
       data = data.filter(item => item.type === activeTab);
    }
    if (searchQuery) {
      const lower = searchQuery.toLowerCase();
      data = data.filter(item => 
        item.fullText?.toLowerCase().includes(lower) || 
        item.topics?.some(t => t.toLowerCase().includes(lower))
      );
    }

    data.sort((a, b) => sortDesc ? b.year - a.year : a.year - b.year);

    const groups = {};
    data.forEach(item => {
       if (!groups[item.year]) groups[item.year] = [];
       groups[item.year].push(item);
    });

    return Object.entries(groups).sort((a, b) => sortDesc ? b[0] - a[0] : a[0] - b[0]);
  }, [activeTab, searchQuery, sortDesc]);

  const projects = researchData.filter(i => i.type === 'project');
  
  const currentTabColor = tabs.find(t => t.id === activeTab)?.color || "bg-slate-500";

  return (
    <section id="research" className="min-h-screen py-24 bg-[#0a0f1a] text-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black uppercase tracking-[0.1em] mb-6 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600"
          >
            Research
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-slate-500 uppercase tracking-widest text-sm font-bold"
          >
             Publications & Funding
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {interests.map((interest, i) => (
            <InterestCard key={i} {...interest} />
          ))}
        </motion.div>

        <div className="mb-24">
           <motion.h3 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             className="text-2xl font-bold text-white mb-8 flex items-center gap-3"
           >
             <span className="w-1 h-8 bg-emerald-500 rounded-full"></span>
             Funded Projects
           </motion.h3>
          <motion.div 
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {projects.map((project, i) => (
              <ProjectCard key={i} project={project} />
            ))}
          </motion.div>
        </div>

        <div className="bg-[#0f1623]/50 backdrop-blur-sm rounded-[2rem] border border-white/5 p-6 md:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8 mb-10 border-b border-white/5 pb-8">
            <div className="flex flex-wrap gap-3">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 border ${
                    activeTab === tab.id 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30 border-blue-500" 
                      : "bg-[#131b2c] text-slate-400 border-white/5 hover:border-white/10 hover:text-white"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 w-full xl:w-auto">
              <div className="relative group w-full xl:w-72">
                <Search className="absolute left-4 top-3 text-slate-500 w-4 h-4 group-focus-within:text-blue-400 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search database..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#131b2c] border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                />
              </div>
              <button 
                onClick={() => setSortDesc(!sortDesc)}
                className="p-2.5 bg-[#131b2c] border border-white/10 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                title="Sort by Date"
              >
                <Filter className={`w-4 h-4 transition-transform duration-300 ${sortDesc ? 'rotate-0' : 'rotate-180'}`} />
              </button>
            </div>
          </div>

          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
               <motion.div
                 key={activeTab + sortDesc + searchQuery} 
                 initial="hidden"
                 animate="visible"
                 exit="hidden"
                 variants={containerVariant}
               >
                 {groupedData.length > 0 ? (
                    groupedData.map(([year, items]) => (
                       <YearGroup key={year} year={year} items={items} color={currentTabColor} />
                    ))
                 ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-slate-600 border-2 border-dashed border-white/5 rounded-2xl bg-white/[0.02]">
                       <FlaskConical size={48} className="mb-4 opacity-20" />
                       <p>No records found matching your criteria.</p>
                    </div>
                 )}
               </motion.div>
            </AnimatePresence>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-[#0f1623] p-8 rounded-3xl border border-white/5 hover:border-emerald-500/20 transition-colors"
           >
              <h4 className="flex items-center gap-3 text-xl font-bold text-white mb-8">
                 <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                   <Award size={20} /> 
                 </div>
                 Fellowships
              </h4>
              <ul className="space-y-6">
                 <li className="flex justify-between items-center border-b border-white/5 pb-4 group">
                    <span className="text-slate-400 group-hover:text-white transition-colors">GATE Fellowship</span> 
                    <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20 font-mono">2009-2011</span>
                 </li>
                 <li className="flex justify-between items-center border-b border-white/5 pb-4 group">
                    <span className="text-slate-400 group-hover:text-white transition-colors">MHRD Fellowship</span> 
                    <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20 font-mono">2011-2016</span>
                 </li>
              </ul>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-[#0f1623] p-8 rounded-3xl border border-white/5 hover:border-blue-500/20 transition-colors"
           >
              <h4 className="flex items-center gap-3 text-xl font-bold text-white mb-8">
                 <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <CheckCircle2 size={20} /> 
                 </div>
                 Reviewer For
              </h4>
              <div className="flex flex-wrap gap-3">
                 {reviewerRoles.map((journal, i) => (
                    <span key={i} className="px-4 py-2 bg-[#131b2c] rounded-xl text-xs font-bold text-slate-400 border border-white/5 hover:border-blue-500/50 hover:text-blue-300 hover:bg-blue-500/10 transition-all cursor-default">
                       {journal}
                    </span>
                 ))}
              </div>
           </motion.div>
        </div>

      </div>
    </section>
  );
}