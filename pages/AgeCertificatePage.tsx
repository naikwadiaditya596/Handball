import React, { useState } from 'react';
import { useToast } from '../context/ToastProvider';
import Spinner from '../components/Spinner';

const AgeCertificatePage: React.FC = () => {
    const addToast = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [photoName, setPhotoName] = useState<string | null>(null);
    const [birthCertName, setBirthCertName] = useState<string | null>(null);
    const [aadharName, setAadharName] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string | null>>) => {
        if (e.target.files && e.target.files[0]) {
            if (e.target.files[0].size > 2 * 1024 * 1024) { // 2MB limit
                addToast('File size should not exceed 2MB.', 'error');
                e.target.value = ''; // Reset file input
                setter(null);
                return;
            }
            setter(e.target.files[0].name);
        } else {
            setter(null);
        }
    };
    
    const resetFormState = (form: HTMLFormElement) => {
        form.reset();
        setPhotoName(null);
        setBirthCertName(null);
        setAadharName(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            addToast('Application submitted successfully! You will be notified of the status via email.', 'success');
            resetFormState(e.target as HTMLFormElement);
        }, 1500);
    };

    const FileInput: React.FC<{id: string, label: string, name: string, fileName: string | null, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = 
    ({id, label, name, fileName, onChange}) => (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
            <div className="mt-1 flex items-center">
                <label htmlFor={id} className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <span>Choose File</span>
                    <input type="file" name={name} id={id} required className="sr-only" onChange={onChange} accept=".pdf,.jpg,.jpeg,.png"/>
                </label>
                {fileName && <span className="ml-4 text-sm text-gray-500">{fileName}</span>}
            </div>
        </div>
    );

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900">Age Certificate Application</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        Please fill out the form below to apply for your official age certificate.
                    </p>
                </div>
                <div className="mt-12 bg-white p-8 rounded-lg shadow-lg">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <fieldset className="space-y-6">
                            <legend className="text-xl font-semibold text-gray-800">Player's Personal Information</legend>
                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                                <div className="sm:col-span-3">
                                    <label htmlFor="full-name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input type="text" name="full-name" id="full-name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                <div className="sm:col-span-3">
                                    <label htmlFor="dob" className="block text-sm font-medium text-gray-700">Date of Birth</label>
                                    <input type="date" name="dob" id="dob" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                <div className="sm:col-span-3">
                                    <label htmlFor="father-name" className="block text-sm font-medium text-gray-700">Father's Name</label>
                                    <input type="text" name="father-name" id="father-name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                <div className="sm:col-span-3">
                                    <label htmlFor="mother-name" className="block text-sm font-medium text-gray-700">Mother's Name</label>
                                    <input type="text" name="mother-name" id="mother-name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                            </div>
                        </fieldset>

                         <fieldset className="border-t border-gray-200 pt-8 space-y-6">
                            <legend className="text-xl font-semibold text-gray-800">Contact Information</legend>
                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                                <div className="sm:col-span-4">
                                     <label htmlFor="address" className="block text-sm font-medium text-gray-700">Full Address</label>
                                     <textarea name="address" id="address" rows={3} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"></textarea>
                                </div>
                                 <div className="sm:col-span-2">
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                    <input type="tel" name="phone" id="phone" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                            </div>
                        </fieldset>

                        <fieldset className="border-t border-gray-200 pt-8 space-y-6">
                            <legend className="text-xl font-semibold text-gray-800">Required Documents</legend>
                            <p className="text-sm text-gray-500">Please upload clear copies of the following documents (PDF, JPG, PNG accepted, max 2MB each).</p>
                             <div className="space-y-4">
                                <FileInput id="photo-upload" label="Passport Size Photo" name="photo-upload" fileName={photoName} onChange={(e) => handleFileChange(e, setPhotoName)} />
                                <FileInput id="birth-cert-upload" label="Birth Certificate" name="birth-cert-upload" fileName={birthCertName} onChange={(e) => handleFileChange(e, setBirthCertName)} />
                                <FileInput id="aadhar-upload" label="Aadhar Card" name="aadhar-upload" fileName={aadharName} onChange={(e) => handleFileChange(e, setAadharName)} />
                            </div>
                        </fieldset>

                        <div className="pt-5">
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full sm:w-auto inline-flex justify-center py-3 px-8 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300"
                                >
                                    {isSubmitting ? <Spinner /> : 'Submit Application'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AgeCertificatePage;