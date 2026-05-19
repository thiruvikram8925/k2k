/**
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { motion } from 'motion/react';
import { useEffect, useState, useMemo } from 'react';
import { Fish } from 'lucide-react';

export default function UnderwaterBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Deep blue gradient base */}
      <div className="absolute inset-0 bg-ocean-deep" />
      
      {/* Dramatic atmospheric gradients */}
      <div className="absolute inset-0 animate-atmosphere">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-ocean-navy/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-ocean-blue/5 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-ocean-aqua/5 blur-[100px]" />
      </div>

      {/* Subtle Grid Overlay - Recipe 1 influence for technical feel */}
      <div className="absolute inset-0 subtle-grid opacity-30" />

      {/* Dark overlay for depth feel */}
      <div className="absolute inset-0 bg-linear-to-b from-ocean-deep/10 via-transparent to-ocean-deep" />
    </div>
  );
}
