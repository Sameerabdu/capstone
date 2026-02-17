const roleMenus = {
   UNDERWRITER:[
        {label:"DashBoard",path:"/underwriter/dashboard"},
        {label:"Policies",path:"/Policies"},
        {label:"Create Policies",path:"/create-policies"},
    ],
    CLAIMS_ADJUSTER :[
        { label: "Dashboard", path: "/claims_adjuster/dashboard" },
        
    { label: "All Claims", path: "/claims/list" },
   { label: "Create Claim", path: "/claims/create" }
    ],
     REINSURANCE_MANAGER:[
        { label: "Dashboard", path: "/reinsurance_manager/dashboard" },
    { label: "Treaties", path: "/reinsurance/treaties" },
    { label: "Reinsurance", path: "/reinsurance/allocation" },
    ],

    ADMIN:[
        {label:"DashBoard",path:"/admin/dashboard"},
         {label:"User ManageMent",path:"/admin/user"},
         {label:"System Config",path:""},
         
    
    ]

}

export default roleMenus;