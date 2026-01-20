import React, { useState, useEffect } from 'react';
import { Clock, BookOpen, CheckCircle, Circle, AlertCircle } from 'lucide-react';

const JEEMainExam = () => {
  const [timeLeft, setTimeLeft] = useState(3 * 60 * 60); // 3 hours in seconds
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState({});
  const [currentSubject, setCurrentSubject] = useState('Mathematics');
  const [showResult, setShowResult] = useState(false);
  const [isExamStarted, setIsExamStarted] = useState(false);

  const correctAnswers = {
    1: 3, 2: 2, 3: 1, 4: 0, 5: 3, 6: 1, 7: 2, 8: 0, 9: 0, 10: 0,
    11: 1, 12: 0, 13: 1, 14: 3, 15: 1, 16: 3, 17: 1, 18: 1, 19: 1, 20: 1,
    21: 34, 22: 2035, 23: 16, 24: 34, 25: 216,
    26: 2, 27: 1, 28: 3, 29: 0, 30: 3, 31: 1, 32: 3, 33: 3, 34: 3, 35: 0,
    36: 3, 37: 2, 38: 3, 39: 2, 40: 2, 41: 1, 42: 3, 43: 1, 44: 0, 45: 3,
    46: 8, 47: 4, 48: 90, 49: 40, 50: 5,
    51: 1, 52: 1, 53: 2, 54: 3, 55: 2, 56: 2, 57: 1, 58: 3, 59: 1, 60: 1,
    61: 0, 62: 0, 63: 2, 64: 2, 65: 0, 66: 1, 67: 2, 68: 3, 69: 3, 70: 2,
    71: 6, 72: 69, 73: 154, 74: 45, 75: 20
  };

  const questions = [
    // Mathematics Questions (1-25)
    {
      id: 1,
      subject: 'Mathematics',
      question: 'Let a₁, a₂, a₃,... be a G.P. of increasing positive terms. If a₁a₅ = 28 and a₂ + a₄ = 29, then a₆ is equal to:',
      options: ['628', '812', '526', '784'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 2,
      subject: 'Mathematics',
      question: 'Let x = x(y) be the solution of the differential equation y²dx + (x - 1/y)dy = 0. If x(1) = 1, then x(1/2) is:',
      options: ['1/2 + e', '3 + e', '3 - e', '3/(2 + e)'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 3,
      subject: 'Mathematics',
      question: 'Two balls are selected at random one by one without replacement from a bag containing 4 white and 6 black balls. If the probability that the first selected ball is black, given that the second selected ball is also black, is m/n where gcd(m,n) = 1, then m + n is equal to:',
      options: ['4', '14', '13', '11'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 4,
      subject: 'Mathematics',
      question: 'The product of all solutions of the equation e^(5(log_e x)² + 3) = x⁸, x > 0, is:',
      options: ['e^(8/5)', 'e^(6/5)', 'e²', 'e'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 5,
      subject: 'Mathematics',
      question: 'Let the triangle PQR be the image of the triangle with vertices (1,3), (3,1) and (2,4) in the line x + 2y = 2. If the centroid of △PQR is the point (α, β), then 15(α - β) is equal to:',
      options: ['19', '24', '21', '22'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 6,
      subject: 'Mathematics',
      question: 'Let f(x) = 7tan⁸x + 7tan⁶x - 3tan⁴x - 3tan²x, I₁ = ∫₀^(π/4) f(x)dx and I₂ = ∫₀^(π/4) xf(x)dx. Then 7I₁ + 12I₂ is equal to:',
      options: ['2', '1', '2π', 'π'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 7,
      subject: 'Mathematics',
      question: 'Let the parabola y = x² + px - 3 meet the coordinate axes at the points P, Q and R. If the circle C with centre at (-1, -1) passes through the points P, Q and R, then the area of △PQR is:',
      options: ['7', '4', '6', '5'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 8,
      subject: 'Mathematics',
      question: 'Let L₁: (x-1)/2 = (y-2)/3 = (z-3)/4 and L₂: (x-2)/3 = (y-4)/4 = (z-5)/5 be two lines. Then which of the following points lies on the line of the shortest distance between L₁ and L₂?',
      options: ['(14/3, -3, 22/3)', '(-5/3, -7, 1)', '(2, 3, 1/3)', '(8/3, -1, 1/3)'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 9,
      subject: 'Mathematics',
      question: 'Let f(x) be a real differentiable function such that f(0) = 1 and f(x + y) = f(x)f\'(y) + f\'(x)f(y) for all x, y ∈ R. Then Σ(n=1 to 100) log_e f(n) is equal to:',
      options: ['2525', '5220', '2384', '2406'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 10,
      subject: 'Mathematics',
      question: 'From all the English alphabets, five letters are chosen and are arranged in alphabetical order. The total number of ways, in which the middle letter is \'M\', is:',
      options: ['5148', '6084', '4356', '14950'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 11,
      subject: 'Mathematics',
      question: 'Using the principal values of the inverse trigonometric functions, the sum of the maximum and the minimum values of 16((sec⁻¹x)² + (cosec⁻¹x)²) is:',
      options: ['24π²', '22π²', '31π²', '18π²'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 12,
      subject: 'Mathematics',
      question: 'Let f: R → R be a twice differentiable function such that f(x+y) = f(x)f(y) for all x, y ∈ R. If f\'(0) = 4a and f satisfies f\'\'(x) - 3af\'(x) - f(x) = 0, a > 0, then the area of the region R = {(x,y) | 0 ≤ y ≤ f(ax), 0 ≤ x ≤ 2} is:',
      options: ['e² - 1', 'e² + 1', 'e⁴ + 1', 'e⁴ - 1'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 13,
      subject: 'Mathematics',
      question: 'The area of the region, inside the circle (x - 2√3)² + y² = 12 and outside the parabola y² = 2√3x is:',
      options: ['3π + 8', '6π - 16', '3π - 8', '6π - 8'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 14,
      subject: 'Mathematics',
      question: 'Let the foci of a hyperbola be (1, 14) and (1, -12). If it passes through the point (1, 6), then the length of its latus-rectum is:',
      options: ['24/5', '25/6', '144/5', '288/5'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 15,
      subject: 'Mathematics',
      question: 'If Σ(r=1 to n) Tᵣ = (2n-1)(2n+1)(2n+3)(2n+5)/64, then lim(n→∞) Σ(r=1 to n) (1/Tᵣ) is equal to:',
      options: ['0', '2/3', '1', '1/3'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 16,
      subject: 'Mathematics',
      question: 'A coin is tossed three times. Let X denote the number of times a tail follows a head. If μ and σ² denote the mean and variance of X, then the value of 64(μ + σ²) is:',
      options: ['51', '64', '32', '48'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 17,
      subject: 'Mathematics',
      question: 'The number of non-empty equivalence relations on the set {1, 2, 3} is:',
      options: ['6', '5', '7', '4'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 18,
      subject: 'Mathematics',
      question: 'A circle of radius 2 lies in the second quadrant and touches both the coordinate axes. Let r be the radius of a circle that has centre at the point (2, 5) and intersects the circle C at exactly two points. If the set of all possible values of r is the interval (α, β), then 3β - 2α is equal to:',
      options: ['10', '15', '12', '14'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 19,
      subject: 'Mathematics',
      question: 'Let A = {1, 2, 3,..., 10} and B = {m/n : m, n ∈ A, m < n, gcd(m,n) = 1}. Then n(B) is equal to:',
      options: ['36', '31', '37', '29'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 20,
      subject: 'Mathematics',
      question: 'Let z₁, z₂ and z₃ be three complex numbers on the circle |z| = 1 with arg(z₁) = -π/4, arg(z₂) = 0 and arg(z₃) = π/4. If |z₁z̄₂ + z₂z̄₃ + z₃z̄₁|² = α + β√2, α, β ∈ Z, then the value of α² + β² is:',
      options: ['24', '29', '41', '31'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 21,
      subject: 'Mathematics',
      question: 'Let A be a square matrix of order 3 such that det(A) = -2 and det(3 adj(-6 adj(3A))) = 2^(m+n)·3^(mn), m > n. Then 4m + 2n is equal to _______',
      options: [],
      correct: 34,
      type: 'numerical'
    },
    {
      id: 22,
      subject: 'Mathematics',
      question: 'If Σ(r=0 to 5) ¹¹C₂ᵣ₊₂/(2r+2) = m/n, gcd(m,n) = 1, then m - n is equal to _______',
      options: [],
      correct: 2035,
      type: 'numerical'
    },
    {
      id: 23,
      subject: 'Mathematics',
      question: 'Let c⃗ be the projection vector of b⃗ = λî + 4k̂, λ > 0, on the vector a⃗ = î + 2ĵ + 2k̂. If |a⃗ + c⃗| = 7, then the area of the parallelogram formed by the vectors b⃗ and c⃗ is ________',
      options: [],
      correct: 16,
      type: 'numerical'
    },
    {
      id: 24,
      subject: 'Mathematics',
      question: 'Let the function f(x) = {-3ax² - 2, x < 1; a² + bx, x ≥ 1} be differentiable for all x ∈ R, where a > 1, b ∈ R. If the area of the region enclosed by y = f(x) and the line y = -20 is α + β√3, α, β ∈ Z, then the value of α + β is ________',
      options: [],
      correct: 34,
      type: 'numerical'
    },
    {
      id: 25,
      subject: 'Mathematics',
      question: 'Let L₁: (x-1)/3 = (y-1)/(-1) = (z+1)/0 and L₂: (x-2)/2 = y/0 = (z+4)/α, α ∈ R, be two lines, which intersect at the point B. If P is the foot of perpendicular from the point A(1,1,-1) on L₂, then the value of 26α(PB)² is _________',
      options: [],
      correct: 216,
      type: 'numerical'
    },
    // Physics Questions (26-50)
    {
      id: 26,
      subject: 'Physics',
      question: 'An electron is made to enter symmetrically between two parallel and equally but oppositely charged metal plates, each of 10 cm length. The electron emerges out of the electric field region with a horizontal component of velocity 10⁶ m/s. If the magnitude of the electric field between the plates is 9.1 V/cm, then the vertical component of velocity of electron is (mass of electron = 9.1 × 10⁻³¹ kg and charge of electron = 1.6 × 10⁻¹⁹C)',
      options: ['0', '1 × 10⁶ m/s', '16 × 10⁴ m/s', '16 × 10⁶ m/s'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 27,
      subject: 'Physics',
      question: 'Given below are two statements: Statement-I: The equivalent emf of two nonideal batteries connected in parallel is smaller than either of the two emfs. Statement-II: The equivalent internal resistance of two nonideal batteries connected in parallel is smaller than the internal resistance of either of the two batteries. In the light of the above statements, choose the correct answer from the options given below.',
      options: ['Both Statement-I and Statement-II are false', 'Statement-I is false but Statement-II is true', 'Both Statement-I and Statement-II are true', 'Statement-I is true but Statement-II is false'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 28,
      subject: 'Physics',
      question: 'A uniform circular disc of radius \'R\' and mass \'M\' is rotating about an axis perpendicular to its plane and passing through its centre. A small circular part of radius R/2 is removed from the original disc as shown in the figure. Find the moment of inertia of the remaining part of the original disc about the axis as given above.',
      options: ['(7/32)MR²', '(9/32)MR²', '(17/32)MR²', '(13/32)MR²'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 29,
      subject: 'Physics',
      question: 'An amount of ice of mass 10⁻³ kg and temperature -10°C is transformed to vapour of temperature 110°C by applying heat. The total amount of work required for this conversion is (Take specific heat of ice = 2100 Jkg⁻¹K⁻¹, specific heat of water = 4180 Jkg⁻¹K⁻¹, specific heat of steam = 1920 Jkg⁻¹K⁻¹, Latent heat of ice = 3.35 × 10⁵ Jkg⁻¹ and Latent heat of steam = 2.25 × 10⁶ Jkg⁻¹)',
      options: ['3043 J', '3024 J', '3003 J', '3022 J'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 30,
      subject: 'Physics',
      question: 'An electron in the ground state of the hydrogen atom has the orbital radius of 5.3 × 10⁻¹¹ m while that for the electron in third excited state is 8.48 × 10⁻¹⁰ m. The ratio of the de Broglie wavelengths of electron in the excited state to that in the ground state is',
      options: ['3', '16', '9', '4'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 31,
      subject: 'Physics',
      question: 'A bob of mass m is suspended at a point O by a light string of length l and left to perform vertical motion (circular) as shown in figure. Initially, by applying horizontal velocity v₀ at the point \'A\', the string becomes slack when the bob reaches at the point \'D\'. The ratio of the kinetic energy of the bob at the points B and C is ______',
      options: ['1', '2', '3', '4'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 32,
      subject: 'Physics',
      question: 'Given is a thin convex lens of glass (refractive index μ) and each side having radius of curvature R. One side is polished for complete reflection. At what distance from the lens, an object be placed on the optic axis so that the image gets formed on the object itself?',
      options: ['R/μ', 'R/(2μ - 3)', 'μR', 'R/(2μ - 1)'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 33,
      subject: 'Physics',
      question: 'Which of the following circuits represents a forward biased diode? (Refer to the figure with circuits A, B, C, D, E in the exam paper)',
      options: ['(A) and (D) only', '(B), (D) and (E) only', '(C) and (E) only', '(B), (C) and (E) only'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 34,
      subject: 'Physics',
      question: 'Sliding contact of a potentiometer is in the middle of the potentiometer wire having resistance Rₚ = 1Ω as shown in the figure. An external resistance of Rₑ = 2Ω is connected via the sliding contact. The electric current in the circuit is:',
      options: ['0.9 A', '1.35 A', '0.3 A', '1.0 A'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 35,
      subject: 'Physics',
      question: 'A small point of mass m is placed at a distance 2R from the centre O\' of a big uniform solid sphere of mass M and radius R. The gravitational force on \'m\' due to M is F₁. A spherical part of radius R/3 is removed from the big sphere as shown in the figure and the gravitational force on m due to remaining part of M is found to be F₂. The value of ratio F₁:F₂ is',
      options: ['12:11', '11:10', '12:9', '16:9'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 36,
      subject: 'Physics',
      question: 'A closed organ and an open organ tube are filled by two different gases having same bulk modulus but different densities ρ₁ and ρ₂, respectively. The frequency of 9th harmonic of closed tube is identical with 4th harmonic of open tube. If the length of the closed tube is 10 cm and the density ratio of the gases is ρ₁:ρ₂ = 1:16, then the length of the open tube is:',
      options: ['15/7 cm', '20/7 cm', '15/9 cm', '20/9 cm'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 37,
      subject: 'Physics',
      question: 'If B is magnetic field and μ₀ is permeability of free space, then the dimensions of (B/μ₀) is',
      options: ['ML²T⁻²A⁻¹', 'MT⁻²A⁻¹', 'L⁻¹A', 'LT⁻²A⁻¹'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 38,
      subject: 'Physics',
      question: 'A line charge of length \'a\' is kept at the center of an edge of a cube having edge length \'a\' as shown in the figure. If the density of line charge is λ C per unit length, then the total electric flux through all the faces of the cube will be (Take ε₀ as the free space permittivity)',
      options: ['λa/(2ε₀)', 'λa/(4ε₀)', 'λa/(16ε₀)', 'λa/(8ε₀)'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 39,
      subject: 'Physics',
      question: 'Given below are two statements: Statement I: In a vernier callipers, one vernier scale division is always smaller than one main scale division. Statement II: The vernier constant is given by one main scale division multiplied by the number of vernier scale divisions. In the light of the above statements, choose the correct answer from the options given below.',
      options: ['Statement I is true but Statement II is false', 'Statement I is false but Statement II is true', 'Both Statement I and Statement II are false', 'Both Statement I and Statement II are true'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 40,
      subject: 'Physics',
      question: 'The work functions of cesium (Cs) and lithium (Li) metals are 1.9 eV and 2.5 eV, respectively. If we incident a light of wavelength 550 nm on these two metal surfaces, then photo-electric effect is possible for the case of',
      options: ['Both Cs and Li', 'Neither Cs nor Li', 'Cs only', 'Li only'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 41,
      subject: 'Physics',
      question: 'Two spherical bodies of same materials having radii 0.2 m and 0.8 m are placed in same atmosphere. The temperature of the smaller body is 800 K and temperature of the bigger body is 400 K. If the energy radiated from the smaller body is E, the energy radiated from the bigger body is (assume effect of the surrounding temperature to be negligible)',
      options: ['16E', 'E', '64E', '256E'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 42,
      subject: 'Physics',
      question: 'In the diagram given below, there are three lenses formed. Considering negligible thickness of each of them as compared to |R₁| and |R₂|, i.e., the radii of curvature for upper and lower surfaces of the glass lens, the power of the combination is',
      options: ['1/6(1/|R₁| - 1/|R₂|)', '-1/6(1/|R₁| + 1/|R₂|)', '1/6(1/|R₁| + 1/|R₂|)', '-1/6(1/|R₁| - 1/|R₂|)'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 43,
      subject: 'Physics',
      question: 'Given below are two statements: Assertion-(A): If Young\'s double slit experiment is performed in an optically denser medium than air, then the consecutive fringes come closer. Reason-(R): The speed of light reduces in an optically denser medium than air while its frequency does not change. In the light of the above statements, choose the most appropriate answer from the options given below:',
      options: ['Both (A) and (R) are true but (R) is not the correct explanation of (A)', 'Both (A) and (R) are true and (R) is the correct explanation of (A)', '(A) is true but (R) is false', '(A) is false but (R) is true'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 44,
      subject: 'Physics',
      question: 'A parallel-plate capacitor of capacitance 40μF is connected to a 100 V power supply. Now the intermediate space between the plates is filled with a dielectric material of dielectric constant K = 2. Due to the introduction of dielectric material, the extra charge and the change in the electrostatic energy in the capacitor, respectively, are',
      options: ['4 mC and 0.2 J', '8 mC and 2.0 J', '2 mC and 0.4 J', '2 mC and 0.2 J'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 45,
      subject: 'Physics',
      question: 'Which of the following resistivity (ρ) vs temperature (T) curves is most suitable to be used in wire bound standard resistors? (Refer to graphs in exam paper)',
      options: ['Graph 1', 'Graph 2', 'Graph 3', 'Graph 4'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 46,
      subject: 'Physics',
      question: 'The driver sitting inside a parked car is watching vehicles approaching from behind with the help of his side view mirror, which is a convex mirror with radius of curvature R = 2 m. Another car approaches him from behind with a uniform speed of 90 km/hr. When the car is at a distance of 24 m from him, the magnitude of the acceleration of the image of the car in the side view mirror is \'a\'. The value of 100a is _______',
      options: [],
      correct: 8,
      type: 'numerical'
    },
    {
      id: 47,
      subject: 'Physics',
      question: 'Two soap bubbles of radius 2 cm and 4 cm, respectively, are in contact with each other. The radius of curvature of the common surface, in cm, is ______',
      options: [],
      correct: 4,
      type: 'numerical'
    },
    {
      id: 48,
      subject: 'Physics',
      question: 'The position vectors of two 1 kg particles, (A) and (B), are given by r⃗ₐ = (α₁t²î + α₂tĵ + α₃tk̂)m and r⃗ᵦ = (β₁tî + β₂t²ĵ + β₃tk̂)m, where (α₁ = 1 m/s², α₂ = 3nm/s, α₃ = 2 m/s, β₁ = 2 m/s, β₂ = -1 m/s², β₃ = 4pm/s). At t = 1 s, |V⃗ₐ| = |V⃗ᵦ| and velocities V⃗ₐ and V⃗ᵦ of the particles are orthogonal to each other. At t = 1 s, the magnitude of angular momentum of particle (A) with respect to the position of particle (B) is √L kgm²s⁻¹. The value of L is _______',
      options: [],
      correct: 90,
      type: 'numerical'
    },
    {
      id: 49,
      subject: 'Physics',
      question: 'Three conductors of same length having thermal conductivity k₁, k₂ and k₃ are connected as shown in figure. Area of cross sections of 1st and 2nd conductor are same and for 3rd conductor it is double of the 1st conductor. The temperatures are given in the figure. In steady state condition, the value of θ is _______ (Given: k₁ = 60 Js⁻¹m⁻¹K⁻¹, k₂ = 120 Js⁻¹m⁻¹K⁻¹, k₃ = 135 Js⁻¹m⁻¹K⁻¹)',
      options: [],
      correct: 40,
      type: 'numerical'
    },
    {
      id: 50,
      subject: 'Physics',
      question: 'A particle is projected at an angle of 30° from horizontal at a speed of 60 m/s. The height traversed by the particle in the first second is h₀ and height traversed in the last second, before it reaches the maximum height, is h₁. The ratio h₀:h₁ is _________ [Take g = 10 m/s²]',
      options: [],
      correct: 5,
      type: 'numerical'
    },
    // Chemistry Questions (51-75)
    {
      id: 51,
      subject: 'Chemistry',
      question: 'Radius of the first excited state of Helium ion is given as: radius of first stationary state of hydrogen atom.',
      options: ['r = 4a₀', 'r = 2a₀', 'r = a₀/2', 'r = a₀/4'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 52,
      subject: 'Chemistry',
      question: 'The incorrect statements regarding geometrical isomerism are: (A) Propene shows geometrical isomerism. (B) Trans isomer has identical atoms/groups on the opposite sides of the double bond. (C) Cis-but-2-ene has higher dipole moment than trans-but-2-ene. (D) 2-methylbut-2-ene shows two geometrical isomers. (E) Trans-isomer has lower melting point than cis isomer.',
      options: ['(A) and (E) Only', '(A), (D) and (E) Only', '(B) and (C) Only', '(C), (D) and (E) Only'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 53,
      subject: 'Chemistry',
      question: 'A liquid when kept inside a thermally insulated closed vessel at 25°C was mechanically stirred from outside. What will be the correct option for the following thermodynamic parameters?',
      options: ['ΔU < 0, q = 0, w > 0', 'ΔU = 0, q = 0, w = 0', 'ΔU > 0, q = 0, w > 0', 'ΔU = 0, q < 0, w > 0'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 54,
      subject: 'Chemistry',
      question: 'Which of the following electronegativity order is incorrect?',
      options: ['Mg < Be < B < N', 'S < Cl < O < F', 'Al < Si < C < N', 'Al < Mg < B < N'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 55,
      subject: 'Chemistry',
      question: 'Lanthanoid ions with 4f⁷ configuration are: (A) Eu²⁺ (B) Gd³⁺ (C) Eu³⁺ (D) Tb³⁺ (E) Sm²⁺. Choose the correct answer from the options given below:',
      options: ['(A) and (D) only', '(B) and (C) only', '(A) and (B) only', '(B) and (E) only'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 56,
      subject: 'Chemistry',
      question: 'Given below are two statements: Statement I: One mole of propyne reacts with excess of sodium to liberate half a mole of H₂ gas. Statement II: Four g of propyne reacts with NaNH₂ to liberate NH₃ gas which occupies 224 mL at STP.',
      options: ['Statement I is incorrect but Statement II is correct', 'Both Statement I and Statement II are correct', 'Statement I is correct but Statement II is incorrect', 'Both Statement I and Statement II are incorrect'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 57,
      subject: 'Chemistry',
      question: 'The compounds which give positive Fehling\'s test are: (A) HOCH₂-CO-(CHOH)₃-CH₂-OH (B) through (E) as listed in exam',
      options: ['(A), (D) and (E) Only', '(C), (D) and (E) Only', '(A), (C) and (D) Only', '(A), (B) and (C) Only'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 58,
      subject: 'Chemistry',
      question: 'Which of the following electrolyte can be used to obtain H₂S₂O₈ by the process of electrolysis?',
      options: ['Dilute solution of sodium sulphate', 'Acidified dilute solution of sodium sulphate', 'Dilute solution of sulphuric acid', 'Concentrated solution of sulphuric acid'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 59,
      subject: 'Chemistry',
      question: 'Given below are two statements: Statement I: CH₃-O-CH₂-Cl will undergo SN1 reaction though it is a primary halide. Statement II: The compound will not undergo SN2 reaction very easily though it is a primary halide.',
      options: ['Both Statement I and Statement II are incorrect', 'Both Statement I and Statement II are correct', 'Statement I is incorrect but Statement II is correct', 'Statement I is correct but Statement II is incorrect'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 60,
      subject: 'Chemistry',
      question: 'Which of the following acids is a vitamin?',
      options: ['Adipic acid', 'Ascorbic acid', 'Saccharic acid', 'Aspartic acid'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 61,
      subject: 'Chemistry',
      question: 'Match List-I with List-II. (A) Al³⁺ < Mg²⁺ < Na⁺ < F⁻ (B) B < C < O < N (C) B < Al < Mg < K (D) Si < P < S < Cl',
      options: ['(A)-(IV), (B)-(I), (C)-(II), (D)-(III)', '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)', '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)', '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 62,
      subject: 'Chemistry',
      question: 'Which of the following statement is not true for radioactive decay?',
      options: ['Decay constant increases with increase in temperature', 'Amount of radioactive substance remained after three half lives is 1/8th of original amount', 'Decay constant does not depend upon temperature', 'Half life is ln2 times of 1/rate constant'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 63,
      subject: 'Chemistry',
      question: 'The products formed in the following reaction sequence involving CH₃-CHO are:',
      options: ['Product set 1', 'Product set 2', 'CH₃-COOH, CH₃-CHO', 'Product set 4'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 64,
      subject: 'Chemistry',
      question: 'How many different stereoisomers are possible for the given molecule?',
      options: ['2', '1', '4', '3'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 65,
      subject: 'Chemistry',
      question: 'A vessel at 1000 K contains CO₂ with a pressure of 0.5 atm. Some of CO₂ is converted into CO on addition of graphite. If total pressure at equilibrium is 0.8 atm, then Kp is:',
      options: ['1.8 atm', '0.3 atm', '3 atm', '0.18 atm'],
      correct: 0,
      type: 'mcq'
    },
    {
      id: 66,
      subject: 'Chemistry',
      question: 'A solution of aluminium chloride is electrolysed for 30 minutes using a current of 2 A. The amount of the aluminium deposited at the cathode is [Given: molar mass of aluminium and chlorine are 27 g/mol and 35.5 g/mol respectively. Faraday constant = 96500 C/mol]',
      options: ['1.660 g', '0.336 g', '0.441 g', '1.007 g'],
      correct: 1,
      type: 'mcq'
    },
    {
      id: 67,
      subject: 'Chemistry',
      question: 'The IUPAC name of the given compound is:',
      options: ['Methyl-6-carboxy-2,5-dimethylhexanoate', '2-Carboxy-5-methoxycarbonylhexane', '6-Methoxycarbonyl-2,5-dimethylhexanoic acid', 'Methyl-5-carboxy-2-methylhexanoate'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 68,
      subject: 'Chemistry',
      question: 'In which of the following complexes the CFSE (Δₒ) will be equal to zero?',
      options: ['[Fe(en)₃]Cl₃', 'K₄[Fe(CN)₆]', '[Fe(NH₃)₆]Br₂', 'K₃[Fe(SCN)₆]'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 69,
      subject: 'Chemistry',
      question: 'Arrange the following solutions in order of their increasing boiling points. (i) 10⁻⁴M NaCl (ii) 10⁻⁴M Urea (iii) 10⁻³M NaCl (iv) 10⁻²M NaCl',
      options: ['(i) < (ii) < (iii) < (iv)', '(iv) < (iii) < (i) < (ii)', '(ii) < (i) < (iii) < (iv)', '(ii) < (i) < (iii) < (iv)'],
      correct: 3,
      type: 'mcq'
    },
    {
      id: 70,
      subject: 'Chemistry',
      question: 'From the magnetic behaviour of [NiCl₄]²⁻ (paramagnetic) and [Ni(CO)₄] (diamagnetic), choose the correct geometry and oxidation state.',
      options: ['[NiCl₄]²⁻: Ni(II), tetrahedral; [Ni(CO)₄]: Ni(II), square planar', '[NiCl₄]²⁻: Ni(II), square planar; [Ni(CO)₄]: Ni(0), square planar', '[NiCl₄]²⁻: Ni(II), tetrahedral; [Ni(CO)₄]: Ni(0), tetrahedral', '[NiCl₄]²⁻: Ni(0), tetrahedral; [Ni(CO)₄]: Ni(0), square planar'],
      correct: 2,
      type: 'mcq'
    },
    {
      id: 71,
      subject: 'Chemistry',
      question: 'The number of molecules/ions that show linear geometry among the following is: SO₂, BeCl₂, CO₂, N₃⁻, NO₂, F₂O, XeF₂, NO₂⁺, I₃⁻, O₃',
      options: [],
      correct: 6,
      type: 'numerical'
    },
    {
      id: 72,
      subject: 'Chemistry',
      question: 'The molecule A changes into its isomeric form B by following a first order kinetics at a temperature of 1000 K. If the energy barrier with respect to reactant energy for such isomeric transformation is 191.48 kJ/mol and the frequency factor is 10²⁰, the time required for 50% molecules of A to become B is _________ picoseconds (nearest integer). [R = 8.314 J/K/mol]',
      options: [],
      correct: 69,
      type: 'numerical'
    },
    {
      id: 73,
      subject: 'Chemistry',
      question: 'Consider the following sequence of reactions: (A) → product. Molar mass of the product formed is _______',
      options: [],
      correct: 154,
      type: 'numerical'
    },
    {
      id: 74,
      subject: 'Chemistry',
      question: 'Some CO₂ gas was kept in a sealed container at a pressure of 1 atm and at 273 K. This entire amount of gas was later passed through an aqueous solution of Ca(OH)₂. The excess unreacted Ca(OH)₂ was later neutralized with 0.1 M of 40 mL HCl. If the volume of the sealed container of CO₂ was x cm³, then x is ________ (nearest integer). [Given: The entire amount of CO₂(g) reacted with exactly half the initial amount of Ca(OH)₂ present in the aqueous solution]',
      options: [],
      correct: 45,
      type: 'numerical'
    },
    {
      id: 75,
      subject: 'Chemistry',
      question: 'In Carius method for estimation of halogens, 180 mg of an organic compound produced 143.5 mg of AgCl. The percentage composition of chlorine in the compound is _______ %. (Given: molar mass in g/mol: Ag: 108, Cl: 35.5)',
      options: [],
      correct: 20,
      type: 'numerical'
      }
    ];

    useEffect(() => {
      if (!isExamStarted || showResult) return;
      
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setShowResult(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }, [isExamStarted, showResult]);

    const handleStartExam = () => {
      setIsExamStarted(true);
    };

    const handleAnswerSelect = (questionId, answerIndex) => {
      setAnswers({
        ...answers,
        [questionId]: answerIndex
      });
    };

    const handleNumericAnswer = (questionId, value) => {
      setAnswers({
        ...answers,
        [questionId]: value
      });
    };

    const handleMarkForReview = (questionId) => {
      setMarkedForReview({
        ...markedForReview,
        [questionId]: !markedForReview[questionId]
      });
    };

    const handleNextQuestion = () => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      }
    };

    const handlePrevQuestion = () => {
      if (currentQuestion > 0) {
        setCurrentQuestion(currentQuestion - 1);
      }
    };

    const handleEndExam = () => {
      setShowResult(true);
    };

    const calculateScore = () => {
      let correct = 0;
      let partial = 0;

      Object.entries(answers).forEach(([qId, ans]) => {
        const q = questions.find(q => q.id === parseInt(qId));
        if (q && q.type === 'mcq') {
          if (ans === q.correct) correct++;
        } else if (q && q.type === 'numerical') {
          if (Math.abs(ans - q.correct) <= 0.01) correct++;
          else if (ans !== undefined) partial++;
        }
      });

      return { correct, partial, unanswered: questions.length - Object.keys(answers).length };
    };

    const formatTime = (seconds) => {
      const hrs = Math.floor(seconds / 3600);
      const mins = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    if (!isExamStarted) {
      return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
          <div style={{ textAlign: 'center', padding: '40px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h1>JEE Main Exam Simulator</h1>
            <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>75 Questions | 3 Hours | Physics, Chemistry, Mathematics</p>
            <button onClick={handleStartExam} style={{ padding: '15px 40px', fontSize: '18px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Start Exam
            </button>
          </div>
        </div>
      );
    }

    if (showResult) {
      const { correct, partial, unanswered } = calculateScore();
      return (
        <div style={{ padding: '40px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
          <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h1>Exam Complete</h1>
            <div style={{ marginTop: '30px', fontSize: '18px' }}>
              <p><strong>Correct Answers:</strong> {correct} × 4 = {correct * 4} marks</p>
              <p><strong>Partial Correct:</strong> {partial} × 1 = {partial} marks</p>
              <p><strong>Unanswered:</strong> {unanswered}</p>
              <hr style={{ margin: '20px 0' }} />
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>Total Score: {correct * 4 + partial} marks</p>
            </div>
          </div>
        </div>
      );
    }

    const currentQ = questions[currentQuestion];
    const isAnswered = answers[currentQ.id] !== undefined;
    const isMarked = markedForReview[currentQ.id];

    return (
      <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
        {/* Sidebar */}
        <div style={{ width: '300px', backgroundColor: '#2c3e50', color: 'white', padding: '20px', overflowY: 'auto' }}>
          <h2>Questions</h2>
          <div style={{ marginTop: '20px' }}>
            <div style={{ marginBottom: '20px' }}>
              <p><Clock size={20} style={{ display: 'inline' }} /> {formatTime(timeLeft)}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '5px' }}>
              {questions.map(q => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(q.id - 1)}
                  style={{
                    padding: '8px',
                    backgroundColor: currentQ.id === q.id ? '#007bff' : answers[q.id] !== undefined ? '#28a745' : '#555',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  {q.id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
          <h2>{currentQ.subject} - Question {currentQ.id}/75</h2>
          <p style={{ fontSize: '18px', marginTop: '20px', lineHeight: '1.6' }}>{currentQ.question}</p>

          {currentQ.type === 'mcq' ? (
            <div style={{ marginTop: '30px' }}>
              {currentQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(currentQ.id, idx)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '15px',
                    marginBottom: '10px',
                    backgroundColor: answers[currentQ.id] === idx ? '#007bff' : '#e9ecef',
                    color: answers[currentQ.id] === idx ? 'white' : 'black',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '16px'
                  }}
                >
                  {String.fromCharCode(65 + idx)}) {opt}
                </button>
              ))}
            </div>
          ) : (
            <div style={{ marginTop: '30px' }}>
              <input
                type="number"
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleNumericAnswer(currentQ.id, parseFloat(e.target.value) || 0)}
                placeholder="Enter numeric answer"
                style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ddd' }}
              />
            </div>
          )}

          <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
            <button onClick={handlePrevQuestion} disabled={currentQuestion === 0} style={{ padding: '10px 20px', cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer' }}>
              Previous
            </button>
            <button onClick={handleMarkForReview} style={{ padding: '10px 20px', backgroundColor: isMarked ? '#ffc107' : '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              {isMarked ? 'Marked for Review' : 'Mark for Review'}
            </button>
            <button onClick={handleNextQuestion} disabled={currentQuestion === questions.length - 1} style={{ padding: '10px 20px', cursor: currentQuestion === questions.length - 1 ? 'not-allowed' : 'pointer' }}>
              Next
            </button>
            <button onClick={handleEndExam} style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              End Exam
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default JEEMainExam;