
const ShipmentsInfo = ({deliveryMethod,  formData}) => {

  return (
	  <>
		<div className="max-w-[240px] mx-auto">
      {deliveryMethod === 'courier' && (
        <h3 className="text-orange-500 font-medium mb-2">Курьерская доставка</h3>
      )}
      {deliveryMethod === 'otherCity' && (
        <h3 className="text-orange-500 font-medium mb-2">Доставка в Регионы</h3>
      )}
      {deliveryMethod === 'pickup' && (
        <h3 className="text-orange-500 font-medium mb-2">Самововыз</h3>
      )}  
          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Кому:</span>
              <span>{formData?.firstName+' '+formData?.lastName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Телефон:</span>
              <span>{formData?.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">E-mail:</span>
              <span>{formData?.email}</span>
            </div>
          </div>
      </div>
	  </>
  );
};

export default ShipmentsInfo;