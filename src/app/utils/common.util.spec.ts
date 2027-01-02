/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { MatSort, SortDirection } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { RawResources, SchedulerResourceInfo } from '@app/models/resource-info.model';
import { CommonUtil } from './common.util';

describe('CommonUtil', () => {
  it('should have createUniqId method', () => {
    expect(CommonUtil.createUniqId).toBeTruthy();
  });

  it('checking formatMemoryBytes method result', () => {
    const inputs: number[] = [
      0, 100, 1100, 1200000, 1048576000, 1300000000, 1400000000000, 1500000000000000,
      1500000000000000000,
    ];
    const expected: string[] = [
      '0 B',
      '100 B',
      '1.07 KiB',
      '1.14 MiB',
      '1,000 MiB',
      '1.21 GiB',
      '1.27 TiB',
      '1.33 PiB',
      '1.3 EiB',
    ];
    for (let index = 0; index < inputs.length; index = index + 1) {
      expect(CommonUtil.formatMemoryBytes(inputs[index])).toEqual(expected[index]);
      expect(CommonUtil.formatMemoryBytes(inputs[index].toString())).toEqual(expected[index]);
    }
  });

  it('checking formatEphemeralStorageBytes method result', () => {
    const inputs: number[] = [
      0, 100, 1100, 1200000, 1048576000, 1300000000, 1400000000000, 1500000000000000,
      1500000000000000000,
    ];
    const expected: string[] = [
      '0 B',
      '100 B',
      '1.1 kB',
      '1.2 MB',
      '1.05 GB',
      '1.3 GB',
      '1.4 TB',
      '1.5 PB',
      '1.5 EB',
    ];
    for (let index = 0; index < inputs.length; index = index + 1) {
      expect(CommonUtil.formatEphemeralStorageBytes(inputs[index])).toEqual(expected[index]);
      expect(CommonUtil.formatEphemeralStorageBytes(inputs[index].toString())).toEqual(
        expected[index]
      );
    }
  });

  it('checking formatCpuCore method result', () => {
    const inputs: number[] = [
      0, 100, 1000, 1555, 1555555, 1555555555, 1555555555555, 1555555555555555, 1555555555555555555,
      1555555555555555555555,
    ];
    const expected: string[] = [
      '0',
      '100m',
      '1',
      '1.56',
      '1.56k',
      '1.56M',
      '1.56G',
      '1.56T',
      '1.56P',
      '1.56E',
    ];
    for (let index = 0; index < inputs.length; index = index + 1) {
      expect(CommonUtil.formatCpuCore(inputs[index])).toEqual(expected[index]);
      expect(CommonUtil.formatCpuCore(inputs[index].toString())).toEqual(expected[index]);
    }
  });

  it('checking formatOtherResource method result', () => {
    const inputs: number[] = [
      0, 100, 1000, 1555, 1555555, 1555555555, 1555555555555, 1555555555555555, 1555555555555555555,
    ];
    const expected: string[] = [
      '0',
      '100',
      '1k',
      '1.56k',
      '1.56M',
      '1.56G',
      '1.56T',
      '1.56P',
      '1.56E',
    ];
    for (let index = 0; index < inputs.length; index = index + 1) {
      expect(CommonUtil.formatOtherResource(inputs[index])).toEqual(expected[index]);
      expect(CommonUtil.formatOtherResource(inputs[index].toString())).toEqual(expected[index]);
    }
  });

  describe('checkin absoluteUsedMemoryColumnFormatter method result', () => {
    it('should return an empty string for undefined input', () => {
      expect(CommonUtil.absoluteUsedMemoryColumnFormatter(undefined)).toBe('');
    });
    it('should return "n/a" for "n/a" input', () => {
      expect(CommonUtil.absoluteUsedMemoryColumnFormatter('n/a')).toBe(
        '<strong>Memory:</strong> n/a'
      );
    });
    it('should format memory percentage correctly', () => {
      expect(CommonUtil.absoluteUsedMemoryColumnFormatter('Memory: 40%')).toBe(
        '<strong>Memory:</strong> 40%'
      );
    });
    it('should handle input without percentage sign', () => {
      expect(CommonUtil.absoluteUsedMemoryColumnFormatter('40')).toBe(
        '<strong>Memory:</strong> n/a (wrong memory format)'
      );
    });
    it('should handle incorrect input', () => {
      expect(CommonUtil.absoluteUsedMemoryColumnFormatter('cpumMMEORY')).toBe(
        '<strong>Memory:</strong> n/a (wrong memory format)'
      );
    });
  });

  describe('checkin absoluteUsedCPUColumnFormatter method result', () => {
    it('should return an empty string for undefined input', () => {
      expect(CommonUtil.absoluteUsedCPUColumnFormatter(undefined)).toBe('');
    });
    it('should return "n/a" for "n/a" input', () => {
      expect(CommonUtil.absoluteUsedCPUColumnFormatter('n/a')).toBe('<strong>CPU:</strong> n/a');
    });

    it('should format memory percentage correctly', () => {
      expect(CommonUtil.absoluteUsedCPUColumnFormatter('CPU: 60%')).toBe(
        '<strong>CPU:</strong> 60%'
      );
    });
    it('should handle input without percentage sign', () => {
      expect(CommonUtil.absoluteUsedCPUColumnFormatter('60')).toBe(
        '<strong>CPU:</strong> n/a (wrong cpu format)'
      );
    });
    it('should handle incorrect input', () => {
      expect(CommonUtil.absoluteUsedCPUColumnFormatter('cpumMMEORY')).toBe(
        '<strong>CPU:</strong> n/a (wrong cpu format)'
      );
    });
  });

  describe('queueResourceColumnFormatter', () => {
    it('should return an empty string for undefined input', () => {
      expect(CommonUtil.queueResourceColumnFormatter(undefined)).toBe('');
    });

    it('should format multiple resources correctly', () => {
      const input = 'Memory: 50%, CPU: 75%';
      const expected = '<strong>Memory:</strong> 50%<br/><strong>CPU:</strong> 75%';
      expect(CommonUtil.queueResourceColumnFormatter(input)).toBe(expected);
    });

    it('should handle "n/a" values correctly', () => {
      expect(CommonUtil.queueResourceColumnFormatter('n/a')).toBe('n/a');
    });
  });

  describe('sortResourcesByMemory', () => {
    interface Row {
      name: string;
      usedResource: string;
      rawResources: RawResources;
    }
    const row = (
      name: string,
      usedResource: string,
      resource?: { [key: string]: number }
    ): Row => ({
      name,
      usedResource,
      rawResources: { usedResource: resource as SchedulerResourceInfo | undefined },
    });
    const rows = [
      row('a', 'Memory: 47.68 MiB, CPU: 100m', { memory: 50000000, vcore: 100 }),
      row('b', 'n/a'),
      row('c', 'Memory: 1.5 GiB, CPU: 100m', { memory: 1610612736, vcore: 100 }),
      row('d', 'Memory: 143.05 MiB, CPU: 100m', { memory: 150000000, vcore: 100 }),
      row('e', 'CPU: 100m, pods: 1', { vcore: 100, pods: 1 }),
      row('f', 'n/a', {}),
    ];
    const sortNames = (active: string, direction: SortDirection): string[] => {
      const dataSource = new MatTableDataSource<Row>();
      const sort = new MatSort();
      sort.active = active;
      sort.direction = direction;
      dataSource.sort = sort;
      CommonUtil.sortResourcesByMemory(dataSource);
      return dataSource.sortData(rows.slice(), sort).map((r) => r.name);
    };

    it('should sort ascending on memory with empty resources last', () => {
      expect(sortNames('usedResource', 'asc')).toEqual(['e', 'a', 'd', 'c', 'b', 'f']);
    });

    it('should sort descending on memory with empty resources last', () => {
      expect(sortNames('usedResource', 'desc')).toEqual(['c', 'd', 'a', 'e', 'b', 'f']);
    });

    it('should keep the default sort for other columns', () => {
      expect(sortNames('name', 'desc')).toEqual(['f', 'e', 'd', 'c', 'b', 'a']);
    });
  });
});
