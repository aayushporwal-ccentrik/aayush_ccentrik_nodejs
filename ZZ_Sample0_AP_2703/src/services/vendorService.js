
import vendorRepository from '../repositories/vendorRepository.js'


const getAllVendors = () =>{
return vendorRepository.getAllVendors()
}

export default {getAllVendors}

