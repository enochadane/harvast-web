// 'use client';

// import React, { useState } from 'react';

// import Table from '@components/common/Table';
// import Searchbar from '@components/common/Searchbar';
// import PrimaryButton from '@components/common/PrimaryButton';
// import Pagination from '../common/Pagination';
// import { Option } from '@/types/clients';
// import { useLeadsContext } from '@/context/LeadsContext';
// import { sortOptions } from '@/utils/sortOptions';

// const Leads = () => {
//   const [toggleSortBy, setToggleSortBy] = useState<boolean>(false);
//   const {
//     customers: leads,
//     filters,
//     setFilters,
//     customersCount: leadsCount,
//   } = useLeadsContext();

//   const handleSortByClick = () => {
//     setToggleSortBy(!toggleSortBy);
//   };

//   const handleOptionClick = (option: Option) => {
//     setFilters({ ...filters, page: 0, sortBy: option.value, sort: 'ASC' });
//     setToggleSortBy(false);
//   };

//   return (
//     <div className="p-8 mx-8 space-y-5 border border-gray-light rounded-[8px]">
//       <div className="flex flex-col lg:flex-row space-y-5 lg:space-y-0 justify-between items-start lg:items-center">
//         <div className="flex flex-col md:flex-row md:items-center md:space-x-5 space-y-4 md:space-y-0">
//           <h2 className="text-xl font-semibold">Leads</h2>
//           <Searchbar filters={filters} setFilters={setFilters} />
//         </div>
//         <div className="flex space-x-5">
//           <div>
//             <PrimaryButton
//               label="Sort By"
//               imageSrc="/images/icons/funnel-simple.png"
//               className="bg-white border border-black rounded-md py-2 text-sm font-medium"
//               onClick={handleSortByClick}
//             />
//             {toggleSortBy && (
//               <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
//                 <div className="py-1">
//                   {sortOptions.map((option, index) => (
//                     <button
//                       key={index}
//                       className="flex justify-start w-[80%] mx-2 px-4 py-2 text-sm hover:bg-gray-lighter"
//                       onClick={() => {
//                         handleOptionClick(option);
//                       }}
//                     >
//                       {option.text}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//           <div>
//             <PrimaryButton
//               label="Filter"
//               imageSrc="/images/icons/funnel.png"
//               className="bg-white border border-black rounded-md py-2 text-sm font-medium"
//               onClick={() => {}}
//             />
//           </div>
//         </div>
//       </div>
//       <Table customers={leads} filters={filters} setFilters={setFilters} />
//       <Pagination
//         filters={filters}
//         setFilters={setFilters}
//         totalCount={leadsCount}
//       />
//     </div>
//   );
// };

// export default Leads;
