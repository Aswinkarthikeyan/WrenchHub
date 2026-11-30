
import axios from 'axios'
import noti from '../Images/noti.png'
import logout from '../Images/logout.png'
import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:5000/api/auth'
const SERVER_URL = 'http://localhost:5000'

const inputStyle =
    'w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-amber-400'

const goldButton =
    'rounded-lg bg-amber-400 px-4 py-3 font-semibold text-black transition hover:bg-amber-300 disabled:opacity-50'

const panelStyle =
    'rounded-xl border border-zinc-800 bg-zinc-900 p-5'


// ADMIN HOME
const AdminHome = () => {

    const [page, setPage] = useState('Dashboard')

    const menu = [
        'Dashboard',
        'Services',
        'Spares',
        'Bookings',
        'Settings'
    ]

    return (

        <div className="min-h-screen bg-black text-white">

            {/* NAVBAR */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between border-b border-zinc-800 bg-zinc-950 p-4">

                <div className="text-2xl font-bold text-amber-400">
                    WrenchHub Garage
                </div>

                <div className="flex items-center gap-6">

                    <div className="rounded-full border border-amber-400 px-4 py-2 text-sm text-amber-400">
                        Admin
                    </div>

                   

                    <button className="p-2">
                        <img src={logout} alt="Logout" width="25" />
                    </button>

                </div>

            </div>


            {/* ADMIN BODY */}
            <div className="grid min-h-screen grid-cols-1 gap-5 p-5 md:grid-cols-[220px_1fr]">

                {/* SIDEBAR */}
                <div className="sticky top-24 flex h-fit flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-5">

                    <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-zinc-500">
                        Admin Menu
                    </h2>

                    {menu.map((item) => (

                        <button
                            key={item}
                            onClick={() => setPage(item)}
                            className={`rounded-lg p-3 text-left font-semibold transition ${
                                page === item
                                    ? 'bg-amber-400 text-black'
                                    : 'text-zinc-300 hover:bg-zinc-800 hover:text-amber-400'
                            }`}
                        >
                            {item}
                        </button>

                    ))}

                </div>


                {/* PAGE DISPLAY */}
                <div className="min-w-0 p-2">

                    {page === 'Dashboard' && <Dashboard />}

                    {page === 'Bookings' && <Bookings />}

                    {page === 'Services' && <Services />}

                    {page === 'Spares' && <Spares />}

                    {page === 'Settings' && <Settings />}

                </div>

            </div>

        </div>

    )

}

export default AdminHome



// DASHBOARD
export const Dashboard = () => {

    const dashboardItems = [
        'Approved',
        'Pending',
        'Completed',
        'Customers'
    ]

    return (

        <div>

            <h2 className="mb-6 text-2xl font-bold text-amber-400">
                Dashboard
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {dashboardItems.map((item) => (

                    <div
                        key={item}
                        className="rounded-xl border border-zinc-800 bg-zinc-900 p-10 transition hover:border-amber-400"
                    >

                        <p className="text-lg font-semibold text-zinc-300">
                            {item}
                        </p>

                    </div>

                ))}

            </div>

        </div>

    )

}



// SERVICES
export const Services = () => {

    const [serviceData, setServiceData] = useState({
        servicetitle: '',
        servicedescription: '',
        serviceprice: '',
        serviceimage: null
    })

    const [services, setServices] = useState([])
    const [editingId, setEditingId] = useState(null)
    const [loading, setLoading] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [showModal, setShowModal] = useState(false)


    // RESET FORM
    const resetForm = () => {

        setEditingId(null)

        setServiceData({
            servicetitle: '',
            servicedescription: '',
            serviceprice: '',
            serviceimage: null
        })

        document.getElementById('service-form')?.reset()

        setError('')

    }


    // HANDLE INPUT CHANGES
    const handleChange = (e) => {

        const { name, value, files, type } = e.target

        setServiceData({
            ...serviceData,
            [name]: type === 'file' ? files[0] : value
        })

    }


    // FETCH SERVICES
    const getServices = async () => {

        try {

            setLoading(true)

            const response = await axios.get(
                `${API_URL}/services`
            )

            setServices(
                Array.isArray(response.data.services)
                    ? response.data.services
                    : []
            )

        } catch (error) {

            console.log('Fetch Services Error:', error)

            setError(
                error.response?.data?.msg ||
                'Unable to fetch services!'
            )

        } finally {

            setLoading(false)

        }

    }


    useEffect(() => {

        getServices()

    }, [])


    // OPEN EDIT MODAL
    const handleEdit = (service) => {

        setEditingId(service._id)

        setServiceData({
            servicetitle: service.servicetitle,
            servicedescription: service.servicedescription,
            serviceprice: String(service.serviceprice),
            serviceimage: null
        })

        setError('')
        setShowModal(true)

    }


    // CANCEL MODAL
    const cancelEdit = () => {

        resetForm()
        setShowModal(false)

    }


    // OPEN ADD MODAL
    const openAddModal = () => {

        resetForm()
        setShowModal(true)

    }


    // ADD OR UPDATE SERVICE
    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            setSubmitting(true)
            setError('')

            const formData = new FormData()

            formData.append(
                'servicetitle',
                serviceData.servicetitle
            )

            formData.append(
                'servicedescription',
                serviceData.servicedescription
            )

            formData.append(
                'serviceprice',
                serviceData.serviceprice
            )

            if (serviceData.serviceimage) {

                formData.append(
                    'image',
                    serviceData.serviceimage
                )

            }

            let response

            if (editingId) {

                response = await axios.put(
                    `${API_URL}/updateservice/${editingId}`,
                    formData
                )

            } else {

                response = await axios.post(
                    `${API_URL}/addservice`,
                    formData
                )

            }

            alert(
                response.data.msg ||
                'Service saved successfully!'
            )

            await getServices()

            resetForm()
            setShowModal(false)

        } catch (error) {

            console.log('Service Submit Error:', error.response?.data)

            setError(
                error.response?.data?.msg ||
                'Unable to save service!'
            )

        } finally {

            setSubmitting(false)

        }

    }


    // DELETE SERVICE
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this service?'
        )

        if (!confirmDelete) return

        try {

            const response = await axios.delete(
                `${API_URL}/deleteservice/${id}`
            )

            alert(response.data.msg)

            if (editingId === id) {
                cancelEdit()
            }

            await getServices()

        } catch (error) {

            console.log('Delete Service Error:', error)

            alert(
                error.response?.data?.msg ||
                'Unable to delete service!'
            )

        }

    }


    return (

        <div className="p-2">

            {/* HEADER */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <h2 className="text-2xl font-bold text-amber-400">
                    Services Management
                </h2>

                <button
                    onClick={openAddModal}
                    className={goldButton}
                >
                    + Add Service
                </button>

            </div>


            {/* SERVICE LIST */}
            <div className={panelStyle}>

                <h2 className="mb-5 text-xl font-bold text-amber-400">
                    Available Services
                </h2>

                {loading ? (

                    <p className="text-zinc-400">
                        Loading services...
                    </p>

                ) : services.length > 0 ? (

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {services.map((service) => (

                            <div
                                key={service._id}
                                className="overflow-hidden rounded-xl border border-zinc-700 bg-black"
                            >

                                <img
                                    src={`${SERVER_URL}${service.serviceimage}`}
                                    alt={service.servicetitle}
                                    className="h-44 w-full object-cover"
                                />

                                <div className="p-4">

                                    <h3 className="text-lg font-bold text-amber-400">
                                        {service.servicetitle}
                                    </h3>

                                    <p className="mt-2 text-sm text-zinc-400">
                                        {service.servicedescription}
                                    </p>

                                    <p className="mt-3 font-semibold">
                                        ₹{service.serviceprice}
                                    </p>

                                    <div className="mt-4 flex gap-3 border-t border-zinc-800 pt-4">

                                        <button
                                            onClick={() => handleEdit(service)}
                                            className="flex-1 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-black hover:bg-amber-300"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(service._id)}
                                            className="flex-1 rounded-lg border border-red-500/50 px-3 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/10"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p className="text-zinc-500">
                        No services available!
                    </p>

                )}

            </div>


            {/* SERVICE MODAL */}
            {showModal && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">

                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-950 p-6 shadow-2xl">

                        <div className="mb-6 flex items-center justify-between">

                            <h2 className="text-xl font-bold text-amber-400">
                                {editingId ? 'Edit Service' : 'Add Service'}
                            </h2>

                            <button
                                type="button"
                                onClick={cancelEdit}
                                className="text-2xl text-zinc-400 hover:text-white"
                            >
                                ×
                            </button>

                        </div>

                        <form
                            id="service-form"
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-4"
                        >

                            <input
                                type="text"
                                name="servicetitle"
                                placeholder="Service Name"
                                value={serviceData.servicetitle}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />

                            <textarea
                                name="servicedescription"
                                placeholder="Service Description"
                                value={serviceData.servicedescription}
                                onChange={handleChange}
                                className={inputStyle}
                                rows="4"
                                required
                            />

                            <input
                                type="number"
                                name="serviceprice"
                                placeholder="Service Price"
                                value={serviceData.serviceprice}
                                onChange={handleChange}
                                className={inputStyle}
                                min="0"
                                required
                            />

                            <label className="text-sm text-zinc-400">
                                Service Image {editingId && '(Optional)'}
                            </label>

                            <input
                                type="file"
                                name="serviceimage"
                                accept="image/*"
                                onChange={handleChange}
                                className="w-full rounded-lg border border-zinc-700 p-3 text-sm text-white"
                                required={!editingId}
                            />

                            {error && (
                                <p className="text-sm text-red-400">
                                    {error}
                                </p>
                            )}

                            <div className="mt-3 flex gap-3">

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className={`flex-1 ${goldButton}`}
                                >
                                    {submitting ? 'Submitting...' : 'Submit'}
                                </button>

                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="flex-1 rounded-lg border border-zinc-700 px-4 py-3 font-semibold text-white transition hover:bg-zinc-800"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    )

}



// SPARES
export const Spares = () => {

    const [spareData, setSpareData] = useState({
        sparetitle: '',
        sparedescription: '',
        spareprice: '',
        spareimage: null
    })

    const [spares, setSpares] = useState([])
    const [editingId, setEditingId] = useState(null)
    const [loading, setLoading] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [showModal, setShowModal] = useState(false)


    // RESET FORM
    const resetForm = () => {

        setEditingId(null)

        setSpareData({
            sparetitle: '',
            sparedescription: '',
            spareprice: '',
            spareimage: null
        })

        document.getElementById('spare-form')?.reset()

        setError('')

    }


    // HANDLE INPUT CHANGES
    const handleChange = (e) => {

        const { name, value, files, type } = e.target

        setSpareData({
            ...spareData,
            [name]: type === 'file' ? files[0] : value
        })

    }


    // FETCH SPARES
    const getSpares = async () => {

        try {

            setLoading(true)

            const response = await axios.get(
                `${API_URL}/spares`
            )

            setSpares(
                Array.isArray(response.data.spares)
                    ? response.data.spares
                    : []
            )

        } catch (error) {

            console.log('Fetch Spares Error:', error)

            setError(
                error.response?.data?.msg ||
                'Unable to fetch spare parts!'
            )

        } finally {

            setLoading(false)

        }

    }


    useEffect(() => {

        getSpares()

    }, [])


    // EDIT SPARE
    const handleEdit = (spare) => {

        setEditingId(spare._id)

        setSpareData({
            sparetitle: spare.sparetitle,
            sparedescription: spare.sparedescription,
            spareprice: String(spare.spareprice),
            spareimage: null
        })

        setError('')
        setShowModal(true)

    }


    // CANCEL MODAL
    const cancelEdit = () => {

        resetForm()
        setShowModal(false)

    }


    // OPEN ADD MODAL
    const openAddModal = () => {

        resetForm()
        setShowModal(true)

    }


    // ADD OR UPDATE SPARE
    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            setSubmitting(true)
            setError('')

            const formData = new FormData()

            formData.append(
                'sparetitle',
                spareData.sparetitle
            )

            formData.append(
                'sparedescription',
                spareData.sparedescription
            )

            formData.append(
                'spareprice',
                spareData.spareprice
            )

            if (spareData.spareimage) {

                formData.append(
                    'image',
                    spareData.spareimage
                )

            }

            let response

            if (editingId) {

                response = await axios.put(
                    `${API_URL}/updatespare/${editingId}`,
                    formData
                )

            } else {

                response = await axios.post(
                    `${API_URL}/addspare`,
                    formData
                )

            }

            alert(
                response.data.msg ||
                'Spare part saved successfully!'
            )

            await getSpares()

            resetForm()
            setShowModal(false)

        } catch (error) {

            console.log('Spare Submit Error:', error.response?.data)

            setError(
                error.response?.data?.msg ||
                'Unable to save spare part!'
            )

        } finally {

            setSubmitting(false)

        }

    }


    // DELETE SPARE
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this spare part?'
        )

        if (!confirmDelete) return

        try {

            const response = await axios.delete(
                `${API_URL}/deletespare/${id}`
            )

            alert(response.data.msg)

            if (editingId === id) {
                cancelEdit()
            }

            await getSpares()

        } catch (error) {

            console.log('Delete Spare Error:', error)

            alert(
                error.response?.data?.msg ||
                'Unable to delete spare part!'
            )

        }

    }


    return (

        <div className="p-2">

            {/* HEADER */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <h2 className="text-2xl font-bold text-amber-400">
                    Spare Parts Management
                </h2>

                <button
                    onClick={openAddModal}
                    className={goldButton}
                >
                    + Add Spare
                </button>

            </div>


            {/* SPARE LIST */}
            <div className={panelStyle}>

                <h2 className="mb-5 text-xl font-bold text-amber-400">
                    Available Spare Parts
                </h2>

                {loading ? (

                    <p className="text-zinc-400">
                        Loading spare parts...
                    </p>

                ) : spares.length > 0 ? (

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {spares.map((spare) => (

                            <div
                                key={spare._id}
                                className="overflow-hidden rounded-xl border border-zinc-700 bg-black"
                            >

                                <img
                                    src={`${SERVER_URL}${spare.spareimage}`}
                                    alt={spare.sparetitle}
                                    className="h-44 w-full object-cover"
                                />

                                <div className="p-4">

                                    <h3 className="text-lg font-bold text-amber-400">
                                        {spare.sparetitle}
                                    </h3>

                                    <p className="mt-2 text-sm text-zinc-400">
                                        {spare.sparedescription}
                                    </p>

                                    <p className="mt-3 font-semibold">
                                        ₹{spare.spareprice}
                                    </p>

                                    <div className="mt-4 flex gap-3 border-t border-zinc-800 pt-4">

                                        <button
                                            onClick={() => handleEdit(spare)}
                                            className="flex-1 rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-black hover:bg-amber-300"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(spare._id)}
                                            className="flex-1 rounded-lg border border-red-500/50 px-3 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/10"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p className="text-zinc-500">
                        No spare parts available!
                    </p>

                )}

            </div>


            {/* SPARE MODAL */}
            {showModal && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">

                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-950 p-6 shadow-2xl">

                        <div className="mb-6 flex items-center justify-between">

                            <h2 className="text-xl font-bold text-amber-400">
                                {editingId ? 'Edit Spare Part' : 'Add Spare Part'}
                            </h2>

                            <button
                                type="button"
                                onClick={cancelEdit}
                                className="text-2xl text-zinc-400 hover:text-white"
                            >
                                ×
                            </button>

                        </div>

                        <form
                            id="spare-form"
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-4"
                        >

                            <input
                                type="text"
                                name="sparetitle"
                                placeholder="Spare Part Name"
                                value={spareData.sparetitle}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />

                            <textarea
                                name="sparedescription"
                                placeholder="Spare Part Description"
                                value={spareData.sparedescription}
                                onChange={handleChange}
                                className={inputStyle}
                                rows="4"
                                required
                            />

                            <input
                                type="number"
                                name="spareprice"
                                placeholder="Spare Part Price"
                                value={spareData.spareprice}
                                onChange={handleChange}
                                className={inputStyle}
                                min="0"
                                required
                            />

                            <label className="text-sm text-zinc-400">
                                Spare Part Image {editingId && '(Optional)'}
                            </label>

                            <input
                                type="file"
                                name="spareimage"
                                accept="image/*"
                                onChange={handleChange}
                                className="w-full rounded-lg border border-zinc-700 p-3 text-sm text-white"
                                required={!editingId}
                            />

                            {error && (
                                <p className="text-sm text-red-400">
                                    {error}
                                </p>
                            )}

                            <div className="mt-3 flex gap-3">

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className={`flex-1 ${goldButton}`}
                                >
                                    {submitting ? 'Submitting...' : 'Submit'}
                                </button>

                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="flex-1 rounded-lg border border-zinc-700 px-4 py-3 font-semibold text-white transition hover:bg-zinc-800"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    )

}



// BOOKINGS
export const Bookings = () => {

    return (

        <div className={panelStyle}>

            <h2 className="mb-5 text-xl font-bold text-amber-400">
                Bookings
            </h2>

            <p className="text-zinc-400">
                Booking management will be added here.
            </p>

        </div>

    )

}



// SETTINGS
export const Settings = () => {

    return (

        <div className={panelStyle}>

            <h2 className="text-xl font-bold text-amber-400">
                Settings
            </h2>

        </div>

    )

}
