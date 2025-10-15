import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Download, Share2, Calendar, CheckCircle, Trophy, Linkedin } from 'lucide-react';

const CertificatesPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    setUser(loggedInUser);

    // Load completed courses to generate certificates
    const progress = JSON.parse(localStorage.getItem(`progress_${loggedInUser.email}`) || '{}');
    const completedCourses = Object.values(progress)
      .filter(course => course.completed)
      .map(course => ({
        id: course.id,
        title: course.title,
        category: course.category,
        completedDate: course.date,
        duration: course.duration,
        difficulty: course.difficulty
      }));

    setCertificates(completedCourses);
  }, [navigate]);

  const handleDownload = (certificate) => {
    // Create a simple certificate HTML
    const certificateHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            margin: 0;
            padding: 40px;
            font-family: 'Georgia', serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
          }
          .certificate {
            background: white;
            padding: 60px;
            max-width: 800px;
            border: 20px solid #f0f0f0;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          }
          .certificate-header {
            text-align: center;
            margin-bottom: 40px;
          }
          .logo {
            font-size: 48px;
            font-weight: bold;
            background: linear-gradient(135deg, #06B6D4, #A855F7);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 10px;
          }
          .title {
            font-size: 36px;
            color: #333;
            margin: 20px 0;
          }
          .subtitle {
            font-size: 18px;
            color: #666;
            margin-bottom: 40px;
          }
          .recipient {
            text-align: center;
            margin: 40px 0;
          }
          .name {
            font-size: 48px;
            color: #667eea;
            font-weight: bold;
            margin: 20px 0;
            border-bottom: 2px solid #667eea;
            display: inline-block;
            padding-bottom: 10px;
          }
          .course-info {
            text-align: center;
            margin: 40px 0;
            font-size: 20px;
            color: #333;
          }
          .course-name {
            font-weight: bold;
            color: #764ba2;
            font-size: 28px;
            margin: 10px 0;
          }
          .footer {
            margin-top: 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .date, .signature {
            text-align: center;
          }
          .label {
            font-size: 12px;
            color: #999;
            text-transform: uppercase;
          }
          .value {
            font-size: 16px;
            color: #333;
            margin-top: 5px;
          }
          .seal {
            width: 100px;
            height: 100px;
            border: 5px solid #667eea;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            color: #667eea;
            margin: 0 auto;
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="certificate-header">
            <div class="logo">MindStride</div>
            <div class="subtitle">ONE STEP AHEAD</div>
            <div class="title">Certificate of Completion</div>
            <p style="color: #666;">This certifies that</p>
          </div>
          
          <div class="recipient">
            <div class="name">${user.username}</div>
          </div>
          
          <div class="course-info">
            <p>has successfully completed the course</p>
            <div class="course-name">${certificate.title}</div>
            <p style="margin-top: 20px;">
              <strong>Category:</strong> ${certificate.category} | 
              <strong>Level:</strong> ${certificate.difficulty}
            </p>
          </div>
          
          <div class="footer">
            <div class="date">
              <div class="label">Date Completed</div>
              <div class="value">${new Date(certificate.completedDate).toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
              })}</div>
            </div>
            
            <div class="seal">🏆</div>
            
            <div class="signature">
              <div class="label">Certificate ID</div>
              <div class="value">MS-${certificate.id}-${Date.now().toString().slice(-6)}</div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // Open in new window for printing
    const printWindow = window.open('', '_blank');
    printWindow.document.write(certificateHTML);
    printWindow.document.close();
    
    // Trigger print dialog after a short delay
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  const handleShare = (certificate) => {
    const shareText = `I just completed "${certificate.title}" on MindStride! 🎓 #MindStride #Learning #${certificate.category}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'MindStride Certificate',
        text: shareText,
        url: window.location.href
      });
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(shareText);
      alert('Share text copied to clipboard!');
    }
  };

  const handleLinkedIn = (certificate) => {
    const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(certificate.title)}&organizationName=MindStride&issueYear=${new Date(certificate.completedDate).getFullYear()}&issueMonth=${new Date(certificate.completedDate).getMonth() + 1}`;
    window.open(linkedInUrl, '_blank');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/app')}
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2"
          >
            ← Back to Learning
          </button>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            My Certificates
          </h1>
          <div className="w-24"></div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl p-6">
            <Award className="w-10 h-10 text-yellow-400 mb-3" />
            <p className="text-gray-400 text-sm">Total Certificates</p>
            <p className="text-3xl font-bold mt-1">{certificates.length}</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-6">
            <CheckCircle className="w-10 h-10 text-purple-400 mb-3" />
            <p className="text-gray-400 text-sm">Courses Completed</p>
            <p className="text-3xl font-bold mt-1">{certificates.length}</p>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl p-6">
            <Trophy className="w-10 h-10 text-cyan-400 mb-3" />
            <p className="text-gray-400 text-sm">Achievement Rate</p>
            <p className="text-3xl font-bold mt-1">100%</p>
          </div>
        </div>

        {/* Certificates Grid */}
        {certificates.length === 0 ? (
          <div className="bg-gray-900 rounded-2xl p-12 border border-gray-800 text-center">
            <Award className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No certificates yet</h3>
            <p className="text-gray-400 mb-6">
              Complete courses to earn certificates!
            </p>
            <button
              onClick={() => navigate('/app')}
              className="bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-3 rounded-xl font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
            >
              Browse Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((certificate) => (
              <div
                key={certificate.id}
                className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all group cursor-pointer"
                onClick={() => setSelectedCertificate(certificate)}
              >
                {/* Certificate Preview */}
                <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-8 text-center border-b border-gray-800">
                  <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">{certificate.title}</h3>
                  <span className="text-xs px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full">
                    {certificate.category}
                  </span>
                </div>

                {/* Certificate Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Completed {new Date(certificate.completedDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownload(certificate);
                      }}
                      className="flex-1 bg-cyan-500 hover:bg-cyan-600 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShare(certificate);
                      }}
                      className="flex-1 bg-gray-800 hover:bg-gray-700 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </button>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLinkedIn(certificate);
                    }}
                    className="w-full mt-2 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Linkedin className="w-4 h-4" />
                    Add to LinkedIn
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl w-full">
            <button
              onClick={() => setSelectedCertificate(null)}
              className="float-right text-white hover:text-gray-300 text-2xl mb-4"
            >
              ×
            </button>

            {/* Certificate Preview */}
            <div className="bg-white text-black p-12 rounded-2xl shadow-2xl">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent mb-2">
                  MindStride
                </div>
                <p className="text-gray-600 text-sm">ONE STEP AHEAD</p>
                <h2 className="text-4xl font-bold text-gray-800 mt-6 mb-4">
                  Certificate of Completion
                </h2>
                <p className="text-gray-600">This certifies that</p>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-5xl font-bold text-purple-600 border-b-2 border-purple-600 inline-block pb-2">
                  {user.username}
                </h3>
              </div>

              <div className="text-center mb-8">
                <p className="text-gray-700 text-lg mb-2">has successfully completed the course</p>
                <h4 className="text-3xl font-bold text-purple-800 my-4">
                  {selectedCertificate.title}
                </h4>
                <p className="text-gray-600">
                  <strong>Category:</strong> {selectedCertificate.category} | 
                  <strong> Level:</strong> {selectedCertificate.difficulty}
                </p>
              </div>

              <div className="flex justify-between items-center mt-12 pt-8 border-t-2 border-gray-200">
                <div>
                  <p className="text-xs text-gray-500 uppercase">Date Completed</p>
                  <p className="text-gray-800 font-semibold">
                    {new Date(selectedCertificate.completedDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>

                <div className="w-24 h-24 border-4 border-purple-600 rounded-full flex items-center justify-center text-4xl">
                  🏆
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase">Certificate ID</p>
                  <p className="text-gray-800 font-semibold">
                    MS-{selectedCertificate.id}-{Date.now().toString().slice(-6)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => handleDownload(selectedCertificate)}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download / Print
              </button>
              <button
                onClick={() => setSelectedCertificate(null)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificatesPage;