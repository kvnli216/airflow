/*!
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { Button, Dialog as ChakraDialog, Flex, Portal } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "Components/Overlay/Dialog",
};

export default meta;

type Story = StoryObj;

const dialogSizes = ["xl", "cover", "full"] as const;

export const Dialog: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `dialog`: default size is `xl`, the body has padding 4, the header uses `brand.muted`, the footer is separated by a top border, and the content uses `bg` (not `bg.panel`). `cover` and `full` are meant to reach the viewport edges. Use `Dialog` for modals; don't restyle slots with props, change the recipe instead.",
      },
    },
  },
  render: () => (
    <Flex gap={3}>
      {dialogSizes.map((size) => (
        <ChakraDialog.Root key={size} size={size}>
          <ChakraDialog.Trigger asChild>
            <Button variant="outline">{`Open ${size}`}</Button>
          </ChakraDialog.Trigger>
          <Portal>
            <ChakraDialog.Backdrop />
            <ChakraDialog.Positioner>
              <ChakraDialog.Content>
                <ChakraDialog.Header>
                  <ChakraDialog.Title>{`Dialog ${size}`}</ChakraDialog.Title>
                  <ChakraDialog.CloseTrigger />
                </ChakraDialog.Header>
                <ChakraDialog.Body>Body</ChakraDialog.Body>
                <ChakraDialog.Footer>
                  <ChakraDialog.ActionTrigger asChild>
                    <Button variant="outline">Cancel</Button>
                  </ChakraDialog.ActionTrigger>
                </ChakraDialog.Footer>
              </ChakraDialog.Content>
            </ChakraDialog.Positioner>
          </Portal>
        </ChakraDialog.Root>
      ))}
    </Flex>
  ),
};
