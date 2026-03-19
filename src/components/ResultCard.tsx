import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

interface ResultCardProps {
  prediction: string;
  confidence: number;
}

export default function ResultCard({ prediction, confidence }: ResultCardProps) {
  const isSpam = prediction.toLowerCase() === 'spam';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, type: 'spring' }}
      className={`mt-8 p-6 rounded-xl border shadow-sm flex flex-col items-center text-center ${
        isSpam ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'
      }`}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
      >
        {isSpam ? (
          <ShieldAlert className="h-16 w-16 text-[#EA4335] mb-4" />
        ) : (
          <ShieldCheck className="h-16 w-16 text-[#34A853] mb-4" />
        )}
      </motion.div>
      
      <h3 className={`text-2xl font-bold mb-2 ${isSpam ? 'text-red-800' : 'text-green-800'}`}>
        {isSpam ? 'Spam Detected' : 'Looks Safe'}
      </h3>
      
      <div className="w-full max-w-xs mt-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600 font-medium">Confidence</span>
          <span className="font-bold">{(confidence * 100).toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence * 100}%` }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`h-2.5 rounded-full ${isSpam ? 'bg-[#EA4335]' : 'bg-[#34A853]'}`}
          ></motion.div>
        </div>
      </div>
    </motion.div>
  );
}
