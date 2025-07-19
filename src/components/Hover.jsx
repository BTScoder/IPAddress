const Hover = ({diffData}) => {


    // console.log(diffData)
    return ( 

        <>
            <div className="lg:flex items-center justify-between ">
                <div className="ip-address p-2 lg:pe-5 lg:border-e-2 border-gray-300 lg:text-start">
                    <p className="uppercase text-gray-400 text-sm">IP Address</p>
                    <p className="font-bold text-2xl">{diffData?.ip ?? <span>Loading...</span>}</p>
                </div>
                <div className="location p-2 lg:pe-5 lg:border-e-2 border-gray-300 lg:text-start">
                    <p className="uppercase text-gray-400 text-sm">Location</p>
                    <p className="font-bold text-2xl">{diffData?.location?.city ?? <span>Loading...</span>}</p>
                </div>
                <div className="timezone p-2 lg:pe-5 lg:border-e-2 border-gray-300 lg:text-start">
                    <p className="uppercase text-gray-400 text-sm">TIme Zone</p>
                    <p className="font-bold text-2xl">{diffData?.location?.timezone ?? <span>Loading...</span>}</p>
                </div>
                <div className="isp p-2 lg:pe-5 lg:border-e-2 border-gray-300 lg:text-start">
                    <p className="uppercase text-gray-400 text-sm">ISP</p>
                    <p className="font-bold text-2xl">{diffData?.isp ?? <span>Loading...</span>}</p>
                </div>
            </div>

        </>
     );
}
 
export default Hover;